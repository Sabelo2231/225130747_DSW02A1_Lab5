 function blendSurname() {

            let surname =
                document.getElementById("surname").value;

            let font =
                document.getElementById("font").value;

            let color =
                document.getElementById("color").value;

            let output =
                document.getElementById("output");


            /* Clear previous letters */
            output.innerHTML = "";


            /* Reverse option */
            if (document.getElementById("reverse").checked) {
                surname =
                    surname.split("").reverse().join("");
            }


            /* Inject letters one at a time */
            for (let i = 0; i < surname.length; i++) {

                let span =
                    document.createElement("span");

                span.className = "letter";

                span.innerHTML = surname[i];

                span.style.fontFamily = font;

                span.style.color = color;


                /* Reverse */
                if (
                    document.getElementById("sequential").checked ||
                    document.getElementById("reverse").checked
                ) {
                    span.style.left = (15 + (15 * i)) + "px";
                    span.style.top = (15 + (15 * i)) + "px";
                }


                /* Random positions */
                if (document.getElementById("random").checked) {

                    span.style.left =
                        Math.floor(Math.random() * 300) + "px";

                    span.style.top =
                        Math.floor(Math.random() * 100) + "px";

                }

                output.appendChild(span);

            }

        }