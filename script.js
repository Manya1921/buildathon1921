document.getElementById('alertButton').addEventListener('click', () => {
    document.getElementById('statusMessage').textContent = 'Alert initiated...';
    // Placeholder for actual alert logic
    sendAlert();
});

function sendAlert() {
    let latitude = null;
    let longitude = null;
    let audioBlob = null;
    const statusMessageElement = document.getElementById('statusMessage');

    statusMessageElement.textContent = 'Getting location and recording audio...';

    const getLocation = new Promise((resolve) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                latitude = position.coords.latitude;
                longitude = position.coords.longitude;
                console.log('Location:', latitude, longitude);
                resolve();
            }, error => {
                console.error('Error getting location:', error);
                statusMessageElement.textContent = 'Could not get location.';
                resolve(); // Resolve even on error to continue with audio
            });
        } else {
            statusMessageElement.textContent = 'Geolocation not supported.';
            resolve();
        }
    });

    const recordAudio = new Promise((resolve) => {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ audio: true })
                .then(stream => {
                    const mediaRecorder = new MediaRecorder(stream);
                    const audioChunks = [];

                    mediaRecorder.ondataavailable = event => {
                        audioChunks.push(event.data);
                    };

                    mediaRecorder.onstop = () => {
                        audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                        stream.getTracks().forEach(track => track.stop()); // Stop microphone access
                        console.log('Audio recorded:', audioBlob);
                        resolve();
                    };

                    mediaRecorder.start();
                    setTimeout(() => {
                        mediaRecorder.stop();
                    }, 5000); // Record for 5 seconds
                })
                .catch(error => {
                    console.error('Error accessing microphone:', error);
                    statusMessageElement.textContent = 'Could not access microphone.';
                    resolve(); // Resolve even on error to continue
                });
        } else {
            statusMessageElement.textContent = 'Microphone not supported.';
            resolve();
        }
    });

    Promise.all([getLocation, recordAudio]).then(() => {
        // This is where you'd send your data (latitude, longitude, audioBlob)
        console.log('All data gathered. Location:', latitude, longitude, 'Audio:', audioBlob);
        sendDataToBackend(latitude, longitude, audioBlob);
    });
}

function sendDataToBackend(latitude, longitude, audioBlob) {
    const statusMessageElement = document.getElementById('statusMessage');
    statusMessageElement.textContent = 'Sending data to backend...';

    // In a real application, you would send this data to a server.
    // Example using Fetch API:
    /*
    const formData = new FormData();
    formData.append('latitude', latitude);
    formData.append('longitude', longitude);
    if (audioBlob) {
        formData.append('audio', audioBlob, 'audio.webm');
    }
    formData.append('message', 'Emergency Alert!'); // Example alert message

    fetch('/api/alert', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        console.log('Backend response:', data);
        statusMessageElement.textContent = 'Alert sent successfully!';
    })
    .catch(error => {
        console.error('Error sending data to backend:', error);
        statusMessageElement.textContent = 'Failed to send alert.';
    });
    */

    // For now, just simulate success
    setTimeout(() => {
        if (latitude && longitude && audioBlob) {
            statusMessageElement.textContent = `Alert sent with location (${latitude}, ${longitude}) and audio!`;
        } else if (latitude && longitude) {
            statusMessageElement.textContent = `Alert sent with location (${latitude}, ${longitude})!`;
        } else if (audioBlob) {
            statusMessageElement.textContent = 'Alert sent with audio!';
        } else {
            statusMessageElement.textContent = 'Alert sent without location or audio.';
        }
        console.log('Simulated backend send complete.');
        displaySafetyTips(latitude, longitude); // Call function to display safety tips
    }, 1500); // Simulate network delay
}

function displaySafetyTips(latitude, longitude) {
    const safetyTipsElement = document.getElementById('safetyTips');
    safetyTipsElement.innerHTML = '<h2>AI Safety Tips</h2><p>Generating tips based on your location (placeholder)...</p>';

    // In a real application, you would make an API call to an AI service
    // to get safety tips based on the provided latitude and longitude.
    // Example:
    /*
    fetch(`/api/safety-tips?latitude=${latitude}&longitude=${longitude}`)
        .then(response => response.json())
        .then(data => {
            const tips = data.tips; // Assuming data.tips is an array of strings
            let tipsHtml = '<h2>AI Safety Tips</h2><ul>';
            tips.forEach(tip => {
                tipsHtml += `<li>${tip}</li>`;
            });
            tipsHtml += '</ul>';
            safetyTipsElement.innerHTML = tipsHtml;
        })
        .catch(error => {
            console.error('Error fetching safety tips:', error);
            safetyTipsElement.innerHTML = '<h2>AI Safety Tips</h2><p>Could not fetch safety tips at this time.</p>';
        });
    */

    // Simulate AI tips for now
    setTimeout(() => {
        const mockTips = [
            'Stay aware of your surroundings.',
            'Avoid isolated areas, especially at night.',
            'Share your location with trusted contacts.',
            'If you feel unsafe, go to a well-lit and crowded area.'
        ];
        let tipsHtml = '<h2>AI Safety Tips</h2><ul>';
        mockTips.forEach(tip => {
            tipsHtml += `<li>${tip}</li>`;
        });
        tipsHtml += '</ul>';
        safetyTipsElement.innerHTML = tipsHtml;
    }, 2000); // Simulate API call delay
}
