import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm";

const form = document.getElementById('uploadForm');
const fileInput = document.getElementById('fileInput');
const statusText = document.getElementById('status');
const summaryDiv = document.getElementById('aiSummary');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (fileInput.files.length === 0) {
        statusText.textContent = 'Please choose a file first.';
        return;
    }

    summaryDiv.innerHTML = '';

    const formData = new FormData();
    for (const file of fileInput.files) {
        formData.append('documents', file);
    }

    try {
        const response = await axios.post('/upload', formData, {
            onUploadProgress: function (progressEvent) {
                if (progressEvent.total) {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    statusText.textContent = `Uploading: ${percent}%`;
                }
            }
        });
        statusText.textContent = 'Upload successful!';
        console.log('Server reply:', response.data);

        for (const item of response.data.results) {
            const title = document.createElement('h3');
            title.textContent = item.name;
            const paragraph = document.createElement('p');
            paragraph.textContent = item.summary;
            summaryDiv.append(title, paragraph);
        }
    } catch (error) {
        statusText.textContent = 'Upload failed.';
        console.error('Upload error:', error);
    }
});
