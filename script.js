const SUPABASE_URL = "https://wvbgwjxaajrjuhpzvreu.supabase.co";

const SUPABASE_KEY = "sb_publishable_2Z8h8BQJIfF1p-P-ShJqSQ_JuzCsHGU";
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

const arquivo = await (await fetch(foto)).blob();

const nomeArquivo = "foto-" + Date.now() + ".jpg";

const envio = await fetch(
    `${SUPABASE_URL}/storage/v1/object/Fotos/${nomeArquivo}`,
    {
        method: "POST",
        headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            "Content-Type": "image/jpeg"
        },
        body: arquivo
    }
);

if (!envio.ok) {
    throw new Error("Falha no envio: " + await envio.text());
}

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
