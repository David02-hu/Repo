const IMAGE_API = 'http://localhost:8080/api/image';

//sube una imagen y devuelve el JSON del backend 
export async function uploadImage(file ) {
    const forData = new FormData();
    FormData.append('image', file); //debe coincidir con @ResquesParam ("image")

const res = await fetch(`${IMAGE_API}/upload`,{
    method: 'POST',
    body: forData,
});

    return res.json(); 
}

export async function uploadImageToFolder(file, folder) {
    const formData = new FormData(); 
    formData.append('image', file); 
    formData.append('folder', folder); 

    const res = await fetch(`${IMAGE_API}/upload-to-folder`, {
        method: 'POST', 
        body: formData,
    });

    return res.json(); 
}