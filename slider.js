document.querySelectorAll(".drag-scroll").forEach(row => {
  let isDown = false, startX, scrollLeft;

  row.addEventListener("mousedown", e => {
    isDown = true;
    startX = e.pageX;
    scrollLeft = row.scrollLeft;
    row.style.cursor = "grabbing";
  });

  row.addEventListener("mouseleave", () => {
    isDown = false;
    row.style.cursor = "grab";
  });

  row.addEventListener("mouseup", () => {
    isDown = false;
    row.style.cursor = "grab";
  });

  row.addEventListener("mousemove", e => {
    if (!isDown) return;
    e.preventDefault();
    row.scrollLeft = scrollLeft - (e.pageX - startX) * 1.5;
  });

  row.addEventListener("touchstart", e => {
    startX = e.touches[0].pageX;
    scrollLeft = row.scrollLeft;
  });

  row.addEventListener("touchmove", e => {
    row.scrollLeft = scrollLeft - (e.touches[0].pageX - startX) * 1.5;
  });
});
