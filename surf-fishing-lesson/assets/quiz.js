/* Reusable quiz widget.
   Usage:
     <div id="q1" class="quiz"></div>
     <script>
       Quiz.render(document.getElementById('q1'), [
         { q: "Question text",
           options: ["opt A","opt B","opt C","opt D"],
           answer: 2,                 // index of correct option
           explain: "Why this is right." }
       ]);
     </script>
   Multiple questions render as separate quiz blocks inside the container.
*/
(function () {
  function render(container, questions) {
    if (!container) return;
    container.innerHTML = "";
    questions.forEach(function (item, qi) {
      var block = document.createElement("div");
      block.className = "quiz";

      var h = document.createElement("h3");
      h.textContent = "Check your understanding";
      block.appendChild(h);

      var q = document.createElement("p");
      q.className = "q";
      q.textContent = item.q;
      block.appendChild(q);

      var ul = document.createElement("ul");
      ul.className = "options";
      var buttons = [];
      item.options.forEach(function (opt, idx) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opt;
        btn.addEventListener("click", function () {
          // lock all
          buttons.forEach(function (b) { b.disabled = true; });
          if (idx === item.answer) {
            btn.classList.add("correct");
            fb.className = "feedback ok";
            fb.textContent = "Correct.";
          } else {
            btn.classList.add("wrong");
            buttons[item.answer].classList.add("correct");
            fb.className = "feedback bad";
            fb.textContent = "Not quite.";
          }
          if (item.explain) {
            var ex = document.createElement("p");
            ex.className = "explain";
            ex.textContent = item.explain;
            block.appendChild(ex);
          }
        });
        li.appendChild(btn);
        ul.appendChild(li);
        buttons.push(btn);
      });
      block.appendChild(ul);

      var fb = document.createElement("p");
      fb.className = "feedback";
      block.appendChild(fb);

      container.appendChild(block);
    });
  }

  window.Quiz = { render: render };
})();
