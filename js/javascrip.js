  (function () {
        var NUM =
          "520000000000"; /* Reemplazar por el número real, con código de país */
        var wa = document.getElementById("wa");
        function upd() {
          var v = document.querySelector('input[name="ev"]:checked').value;
          wa.href =
            "https://wa.me/" +
            NUM +
            "?text=" +
            encodeURIComponent(
              "Hola, quiero cotizar fotografía para: " + v + ".",
            );
        }
        document.querySelectorAll('input[name="ev"]').forEach(function (i) {
          i.addEventListener("change", upd);
        });
        upd();
        var tr = document.getElementById("track");
        function mv(d) {
          tr.scrollBy({ left: d * tr.clientWidth * 0.8, behavior: "smooth" });
        }
        document.getElementById("prev").onclick = function () {
          mv(-1);
        };
        document.getElementById("next").onclick = function () {
          mv(1);
        };
        var tb = document.querySelectorAll("#tabs button"),
          gs = document.querySelectorAll("#grid .g");
        tb.forEach(function (b) {
          b.onclick = function () {
            tb.forEach(function (x) {
              x.setAttribute("aria-pressed", x === b);
            });
            gs.forEach(function (g) {
              g.hidden = b.dataset.f !== "all" && g.dataset.c !== b.dataset.f;
            });
          };
        });
      })();