(function (window) {
    "use strict";

    var BRAND = "BhaskarAdvait Mission🎙️";
    var WIDTH = 1080, HEIGHT = 1350;

    function roundedRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + width, y, x + width, y + height, radius);
        ctx.arcTo(x + width, y + height, x, y + height, radius);
        ctx.arcTo(x, y + height, x, y, radius);
        ctx.arcTo(x, y, x + width, y, radius);
        ctx.closePath();
    }

    function wrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
        var words = String(text || "").split(/\s+/), lines = [], line = "";
        words.forEach(function (word) {
            var test = line ? line + " " + word : word;
            if (line && ctx.measureText(test).width > maxWidth) {
                lines.push(line);
                line = word;
            } else line = test;
        });
        if (line) lines.push(line);
        if (maxLines && lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            var last = lines[lines.length - 1];
            while (last.length && ctx.measureText(last + "…").width > maxWidth) last = last.slice(0, -1);
            lines[lines.length - 1] = last + "…";
        }
        lines.forEach(function (item, index) { ctx.fillText(item, x, y + index * lineHeight); });
        return y + lines.length * lineHeight;
    }

    function niceAxis(maxValue) {
        var rawStep = Math.max(maxValue, 1) / 4;
        var magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
        var step = Math.ceil(rawStep / magnitude) * magnitude;
        return { step: step, max: step * 4 };
    }

    function drawComparisonGraph(ctx, rows, summary) {
        roundedRect(ctx, 84, 718, 912, 225, 24);
        ctx.fillStyle = "#eef0f6";
        ctx.fill();
        ctx.fillStyle = "#26245a";
        ctx.font = "700 22px 'Hanken Grotesk', system-ui, sans-serif";
        ctx.fillText("MONTHLY COMPARISON · KG CO₂e", 116, 758);

        var max = Math.max.apply(null, rows.map(function (row) { return row.value; }).concat([1]));
        rows.forEach(function (row, index) {
            var y = 796 + index * 43;
            ctx.fillStyle = "#45465d";
            ctx.font = "600 22px 'Hanken Grotesk', system-ui, sans-serif";
            ctx.fillText(row.label, 116, y + 5);
            roundedRect(ctx, 320, y - 8, 520, 14, 7);
            ctx.fillStyle = "#d9dce8";
            ctx.fill();
            roundedRect(ctx, 320, y - 8, Math.max(3, 520 * row.value / max), 14, 7);
            ctx.fillStyle = row.color || ["#f5b335", "#4da47b", "#6d5bc6"][index % 3];
            ctx.fill();
            ctx.fillStyle = "#15132b";
            ctx.font = "700 20px 'Hanken Grotesk', system-ui, sans-serif";
            ctx.textAlign = "right";
            ctx.fillText(Number(row.value).toLocaleString(undefined, { maximumFractionDigits: 1 }) + " kg", 964, y + 5);
            ctx.textAlign = "left";
        });

        ctx.fillStyle = "#45465d";
        ctx.font = "600 17px 'Hanken Grotesk', system-ui, sans-serif";
        ctx.fillText("Compared with India total average*: " + summary.india, 116, 911);
        ctx.fillText("Compared with global average*: " + summary.global, 116, 935);
    }

    function drawCategoryGraph(ctx, rows) {
        roundedRect(ctx, 84, 959, 912, 243, 24);
        ctx.fillStyle = "#eef0f6";
        ctx.fill();
        ctx.fillStyle = "#26245a";
        ctx.font = "700 21px 'Hanken Grotesk', system-ui, sans-serif";
        ctx.fillText("CATEGORY BREAKDOWN · KG CO₂e/MONTH", 116, 995);

        var maxValue = Math.max.apply(null, rows.map(function (row) { return row.value; }).concat([1]));
        var axis = niceAxis(maxValue);
        var left = 190, right = 966, top = 1021, bottom = 1147;
        for (var i = 0; i <= 4; i++) {
            var y = top + (bottom - top) * i / 4;
            var tick = axis.max - axis.step * i;
            ctx.fillStyle = "#77798d";
            ctx.font = "500 16px 'Hanken Grotesk', system-ui, sans-serif";
            ctx.textAlign = "right";
            ctx.fillText(tick.toLocaleString(undefined, { maximumFractionDigits: 1 }), 174, y + 6);
            ctx.strokeStyle = "#d6d8e2";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(right, y);
            ctx.stroke();
        }
        ctx.textAlign = "center";
        var columnWidth = (right - left) / rows.length;
        rows.forEach(function (row, index) {
            var center = left + columnWidth * (index + .5);
            var height = Math.max(0, (bottom - top) * row.value / axis.max);
            var barWidth = Math.min(58, columnWidth * .42);
            roundedRect(ctx, center - barWidth / 2, bottom - height, barWidth, Math.max(0, height), 10);
            ctx.fillStyle = index === 0 ? "#f5b335" : "#6d5bc6";
            ctx.fill();
            ctx.fillStyle = "#15132b";
            ctx.font = "700 17px 'Hanken Grotesk', system-ui, sans-serif";
            ctx.fillText(Number(row.value).toLocaleString(undefined, { maximumFractionDigits: 1 }), center, Math.max(top + 15, bottom - height - 7));
            ctx.fillStyle = "#5b5d78";
            ctx.font = "600 16px 'Hanken Grotesk', system-ui, sans-serif";
            ctx.fillText(row.label, center, 1176, columnWidth - 6);
        });
        ctx.textAlign = "left";
    }

    function makeCanvas(data) {
        var canvas = document.createElement("canvas");
        canvas.width = WIDTH;
        canvas.height = HEIGHT;
        var ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas is not available.");

        var background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
        background.addColorStop(0, "#15132b");
        background.addColorStop(1, "#373474");
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        ctx.fillStyle = "rgba(245,179,53,.13)";
        ctx.beginPath();
        ctx.arc(930, 160, 210, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = "rgba(0,0,0,.18)";
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 18;
        roundedRect(ctx, 54, 54, 972, 1242, 42);
        ctx.fillStyle = "#fbfaf8";
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        roundedRect(ctx, 100, 102, 92, 12, 6);
        ctx.fillStyle = "#f5b335";
        ctx.fill();

        ctx.fillStyle = "#15132b";
        ctx.font = "700 32px 'Hanken Grotesk', system-ui, sans-serif";
        ctx.fillText("From " + BRAND + " website", 100, 174);

        if (data.name) {
            ctx.fillStyle = "#5b5d78";
            ctx.font = "600 23px 'Hanken Grotesk', system-ui, sans-serif";
            wrappedText(ctx, "Name: " + data.name, 100, 218, 850, 30, 1);
        }

        ctx.fillStyle = "#5b5d78";
        ctx.font = "700 22px 'Hanken Grotesk', system-ui, sans-serif";
        if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
        ctx.fillText(String(data.kicker || "YOUR RESULT").toUpperCase(), 100, 260);
        if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

        ctx.fillStyle = "#15132b";
        ctx.font = "400 54px 'Young Serif', Georgia, serif";
        wrappedText(ctx, data.title || "Your result", 100, 340, 850, 68, 2);

        ctx.fillStyle = "#26245a";
        ctx.font = "400 150px 'Young Serif', Georgia, serif";
        var value = String(data.value || "");
        while (ctx.measureText(value).width > 860 && ctx.font.match(/(\d+)px/) && Number(ctx.font.match(/(\d+)px/)[1]) > 64) {
            var fontSize = Number(ctx.font.match(/(\d+)px/)[1]) - 6;
            ctx.font = "400 " + fontSize + "px 'Young Serif', Georgia, serif";
        }
        ctx.fillText(value, 100, 535);

        ctx.fillStyle = "#c98a0b";
        ctx.font = "700 28px 'Hanken Grotesk', system-ui, sans-serif";
        ctx.fillText(data.unit || "", 104, 590);

        ctx.fillStyle = "#5b5d78";
        ctx.font = "500 28px 'Hanken Grotesk', system-ui, sans-serif";
        wrappedText(ctx, data.subtitle || "", 100, 652, 850, 40, 2);

        if (Array.isArray(data.comparisonRows) && Array.isArray(data.categoryRows)) {
            drawComparisonGraph(ctx, data.comparisonRows, data.comparisonSummary);
            drawCategoryGraph(ctx, data.categoryRows);
        } else {
            var details = Array.isArray(data.details) ? data.details.slice(0, 5) : [];
            if (details.length) {
                roundedRect(ctx, 84, 718, 912, 354, 28);
                ctx.fillStyle = "#eef0f6";
                ctx.fill();
                ctx.fillStyle = "#26245a";
                ctx.font = "700 22px 'Hanken Grotesk', system-ui, sans-serif";
                if ("letterSpacing" in ctx) ctx.letterSpacing = "2px";
                ctx.fillText(data.detailTitle || "RESULT DETAILS", 116, 770);
                if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

                details.forEach(function (item, index) {
                    var y = 826 + index * 48;
                    ctx.fillStyle = "#45465d";
                    ctx.font = "600 27px 'Hanken Grotesk', system-ui, sans-serif";
                    ctx.fillText(String(item.label || ""), 116, y);
                    ctx.fillStyle = "#15132b";
                    ctx.font = "700 27px 'Hanken Grotesk', system-ui, sans-serif";
                    ctx.textAlign = "right";
                    ctx.fillText(String(item.value || ""), 964, y);
                    ctx.textAlign = "left";
                    if (index < details.length - 1) {
                        ctx.strokeStyle = "#d9dce8";
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(116, y + 18);
                        ctx.lineTo(964, y + 18);
                        ctx.stroke();
                    }
                });
            }
        }

        return canvas;
    }

    function prepare(data) {
        return new Promise(function (resolve, reject) {
            try {
                var canvas = makeCanvas(data);
                canvas.toBlob(function (blob) {
                    if (!blob) { reject(new Error("Could not create the result image.")); return; }
                    var filename = data.filename || "bhaskaradvait-result.png";
                    var file = null;
                    try { file = new File([blob], filename, { type: "image/png" }); } catch (e) {}
                    resolve({ blob: blob, file: file, filename: filename });
                }, "image/png");
            } catch (error) { reject(error); }
        });
    }

    function download(prepared) {
        var url = URL.createObjectURL(prepared.blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = prepared.filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    }

    function share(prepared, details) {
        function openWhatsApp() {
            if (!details.text) return;
            var waUrl = "https://wa.me/?text=" + encodeURIComponent(details.text);
            try { window.open(waUrl, "_blank", "noopener,noreferrer"); } catch (e) {}
        }
        if (prepared.file && navigator.share && navigator.canShare) {
            try {
                var filePayload = { files: [prepared.file] };
                if (navigator.canShare(filePayload)) {
                    var payload = { files: [prepared.file], title: details.title, text: details.text };
                    return navigator.share(payload).then(function () { return "shared"; }).catch(function (error) {
                        if (error && error.name === "AbortError") return "cancelled";
                        download(prepared);
                        openWhatsApp();
                        return "downloaded";
                    });
                }
            } catch (error) {}
        }
        download(prepared);
        openWhatsApp();
        return Promise.resolve("downloaded");
    }

    window.BAMShareCard = { brand: BRAND, prepare: prepare, share: share };
})(window);
