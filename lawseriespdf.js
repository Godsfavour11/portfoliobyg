function downloadLawPDF(cases, filename) {

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("The PDF library could not load. Check your internet connection and try again.");
        return;
    }

    if (!cases || cases.length === 0) {
        alert("There are no cases to download.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        unit: "mm",
        format: "a4"
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;

    let y = 20;

    function addPageIfNeeded(height) {

        if (y + height > pageHeight - margin) {
            doc.addPage();
            y = margin;
        }
    }

    function addWrappedText(text, options = {}) {

        const fontSize = options.fontSize || 11;
        const lineHeight = options.lineHeight || 6;
        const indent = options.indent || 0;

        doc.setFontSize(fontSize);

        const lines = doc.splitTextToSize(
            String(text || ""),
            contentWidth - indent
        );

        addPageIfNeeded(lines.length * lineHeight + 3);

        doc.text(lines, margin + indent, y);

        y += lines.length * lineHeight + 4;
    }

    function addHeading(text) {

        addPageIfNeeded(16);

        doc.setFont("times", "bold");
        doc.setFontSize(15);
        doc.setTextColor(194, 65, 12);

        doc.text(text, margin, y);

        y += 9;

        doc.setTextColor(40, 40, 40);
        doc.setFont("helvetica", "normal");
    }

    // COVER / COLLECTION INTRO
    doc.setFont("times", "bold");
    doc.setFontSize(28);
    doc.setTextColor(194, 65, 12);

    doc.text("WEIRD LAW SERIES", margin, y + 12);

    y += 25;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(70, 70, 70);

    doc.text(
        "Strange Cases. Real Courts.",
        margin,
        y
    );

    y += 12;

    addWrappedText(
        `A collection of ${cases.length} unusual legal case${cases.length === 1 ? "" : "s"}.`,
        { fontSize: 11 }
    );

    addWrappedText(
        "Prepared for educational and informational purposes. Please consult the cited authorities for legal research.",
        { fontSize: 9 }
    );

    cases.forEach((item, index) => {

        doc.addPage();

        y = margin;

        doc.setFont("times", "bold");
        doc.setFontSize(21);
        doc.setTextColor(194, 65, 12);

        const titleLines = doc.splitTextToSize(
            item.title,
            contentWidth
        );

        doc.text(titleLines, margin, y);

        y += titleLines.length * 9 + 5;

        doc.setTextColor(50, 50, 50);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);

        addWrappedText(item.subtitle || "");

        addWrappedText(
            `Case: ${item.caseName || "Not specified"}`
        );

        addWrappedText(
            `Jurisdiction: ${item.jurisdiction || "Not specified"}`
        );

        addWrappedText(
            `Year: ${item.year || "Not specified"}`
        );

        addWrappedText(
            `Contributor: ${item.contributor || "Editorial Team"}`
        );

        y += 3;

        addHeading("The Story");

        addWrappedText(item.intro || "");

        if (item.hook) {
            addWrappedText(item.hook, {
                fontSize: 11
            });
        }

        (item.content || []).forEach(section => {

            addHeading(section.heading);

            addWrappedText(section.text);
        });

        addHeading("The Final Word");

        addWrappedText(item.conclusion || "");

        if (item.sources && item.sources.length) {

            addHeading("Sources");

            item.sources.forEach(source => {
                addWrappedText(source, {
                    fontSize: 9
                });
            });
        }

    });

    // PAGE NUMBERS
    const totalPages = doc.internal.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {

        doc.setPage(page);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(130, 130, 130);

        doc.text(
            `Weird Law Series | Page ${page} of ${totalPages}`,
            pageWidth / 2,
            pageHeight - 10,
            { align: "center" }
        );
    }

    doc.save(filename);
}