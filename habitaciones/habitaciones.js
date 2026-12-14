
// SELECCIONAR HABITACIÓN

document.querySelectorAll(".choose").forEach(boton => {

    boton.addEventListener("click", function() {

        const habitacion = this.dataset.room;

        document.getElementById("tipo").value = habitacion;

        document.getElementById("huespedes").value =
            habitacion === "Individual" ? "1" : "2";

        document.getElementById("reservas").scrollIntoView({
            behavior: "smooth"
        });

    });

});
