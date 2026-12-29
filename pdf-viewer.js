// ================================================================
// PDF VIEWER
// ================================================================

document.addEventListener("DOMContentLoaded", () => {

  // Check that PDF.js loaded correctly
  if (typeof pdfjsLib === "undefined") {
    console.error("PDF.js failed to load.");
    return;
  }

  // PDF.js worker
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";


  // ================================================================
  // GET ELEMENTS
  // ================================================================

  const pdfModal = document.getElementById("pdfModal");
  const pdfModalTitle = document.getElementById("pdfModalTitle");
  const pdfCanvasWrap = document.getElementById("pdfCanvasWrap");
  const pdfCloseBtn = document.getElementById("pdfCloseBtn");


  // Make sure all modal elements exist
  if (
    !pdfModal ||
    !pdfModalTitle ||
    !pdfCanvasWrap ||
    !pdfCloseBtn
  ) {
    console.error("PDF modal elements were not found.");
    return;
  }


  // ================================================================
  // OPEN PDF MODAL
  // ================================================================

  async function openPdfModal(pdfUrl, title) {

    // Check for missing PDF path
    if (!pdfUrl || pdfUrl === ".") {

      console.error("Invalid PDF path:", pdfUrl);

      pdfModalTitle.textContent = title;

      pdfCanvasWrap.innerHTML =
        '<p class="wp-pdf-loading">This piece does not have a valid PDF file yet.</p>';

      pdfModal.classList.add("wp-is-open");
      pdfModal.setAttribute("aria-hidden", "false");

      return;
    }


    // Set title
    pdfModalTitle.textContent = title;


    // Show loading message
    pdfCanvasWrap.innerHTML =
      '<p class="wp-pdf-loading">Loading…</p>';


    // Open modal
    pdfModal.classList.add("wp-is-open");
    pdfModal.setAttribute("aria-hidden", "false");


    try {

      console.log("Loading PDF:", pdfUrl);

      // Load PDF
      const pdf = await pdfjsLib
        .getDocument(pdfUrl)
        .promise;


      // Clear loading message
      pdfCanvasWrap.innerHTML = "";


      // Render every page
      for (
        let pageNum = 1;
        pageNum <= pdf.numPages;
        pageNum++
      ) {

        const page = await pdf.getPage(pageNum);


        const viewport = page.getViewport({
          scale: 1.4
        });


        // Create canvas
        const canvas =
          document.createElement("canvas");


        canvas.width = viewport.width;
        canvas.height = viewport.height;


        const ctx =
          canvas.getContext("2d");


        // Render page
        await page.render({
          canvasContext: ctx,
          viewport: viewport
        }).promise;


        // Add canvas to viewer
        pdfCanvasWrap.appendChild(canvas);

      }

    } catch (error) {

      console.error("PDF loading error:", error);

      pdfCanvasWrap.innerHTML =
        '<p class="wp-pdf-loading">Couldn\'t load this piece right now. Check that the PDF filename and folder are correct.</p>';

    }

  }


  // ================================================================
  // CLOSE PDF MODAL
  // ================================================================

  function closePdfModal() {

    pdfModal.classList.remove("wp-is-open");

    pdfModal.setAttribute("aria-hidden", "true");

    pdfCanvasWrap.innerHTML = "";

  }


  // ================================================================
  // READ BUTTONS
  // ================================================================

  const readButtons =
    document.querySelectorAll(".wp-read-btn");


  console.log(
    "Read buttons found:",
    readButtons.length
  );


  readButtons.forEach((btn) => {

    btn.addEventListener("click", () => {

      const pdfUrl =
        btn.getAttribute("data-pdf");

      const title =
        btn.getAttribute("data-title") || "Reading";


      console.log(
        "Read button clicked:",
        pdfUrl
      );


      openPdfModal(
        pdfUrl,
        title
      );

    });

  });


  // ================================================================
  // CLOSE BUTTON
  // ================================================================

  pdfCloseBtn.addEventListener(
    "click",
    closePdfModal
  );


  // ================================================================
  // CLICK OUTSIDE MODAL TO CLOSE
  // ================================================================

  pdfModal.addEventListener(
    "click",
    (event) => {

      if (event.target === pdfModal) {
        closePdfModal();
      }

    }
  );


  // ================================================================
  // ESCAPE KEY TO CLOSE
  // ================================================================

  document.addEventListener(
    "keydown",
    (event) => {

      if (event.key === "Escape") {
        closePdfModal();
      }

    }
  );


  // ================================================================
  // DISABLE RIGHT CLICK ON PDF CANVASES
  // ================================================================

  pdfCanvasWrap.addEventListener(
    "contextmenu",
    (event) => {
      event.preventDefault();
    }
  );

});
