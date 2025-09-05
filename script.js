document.getElementById('download').addEventListener('click', function() {
    const link = document.getElementById('link').value;
    if (!link) return alert('Masukkan link TikTok video');

    // Contoh menggunakan API pihak ketiga, sesuaikan dengan API yang Anda gunakan
    // Pastikan Anda memiliki API key atau menggunakan API yang tidak memerlukan autentikasi
    fetch(`https://api.tikdown.org/download?url=${link}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const videoUrl = data.data.video;
                const caption = data.data.caption;

                // Tampilkan video preview
                const videoPreview = document.getElementById('video-preview');
                videoPreview.innerHTML = `<video width="320" height="240" controls><source src="${videoUrl}" type="video/mp4">Your browser does not support the video tag.</video>`;

                // Tampilkan caption
                document.getElementById('caption').innerText = caption;

                // Fungsi download
                const a = document.createElement('a');
                a.href = videoUrl;
                a.download = 'tiktok-video.mp4';
                a.click();
            } else {
                alert('Gagal mengambil video');
            }
        })
        .catch(error => console.error('Error:', error));
});
