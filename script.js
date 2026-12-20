const botao = document.getElementById("entrar");
const camera = document.getElementById("camera");

let fluxoCamera;

botao.addEventListener("click", async function() {

    try {
        fluxoCamera = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        camera.srcObject = fluxoCamera;

        await camera.play();

        if (camera.readyState < 2) {
            await new Promise(resolve => {
                camera.addEventListener("loadeddata", resolve, {
                    once: true
                });
            });
        }

        const canvas = document.createElement("canvas");

        canvas.width = camera.videoWidth;
        canvas.height = camera.videoHeight;

        const contexto = canvas.getContext("2d");

        contexto.drawImage(
            camera,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const foto = canvas.toDataURL("image/jpeg");

        sessionStorage.setItem("minhaFoto", foto);

        fluxoCamera.getTracks().forEach(function(track) {
            track.stop();
        });

        window.location.href = "surpresa.html";

    } catch (erro) {
        if (fluxoCamera) {
            fluxoCamera.getTracks().forEach(track => track.stop());
        }

        alert("Erro: " + erro.message);
    }

});