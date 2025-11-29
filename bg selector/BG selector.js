// -------------------------------
// ✅ YOUR ORIGINAL VARIABLES
// -------------------------------

const form = document.getElementById('wedding-form');
const formContainer = document.getElementById('form-container');
const successContainer = document.getElementById('success-container');
const summaryList = document.getElementById('summary-list');

let imageDataUrl = null; 

const fileInput = document.getElementById('imageUpload');
const dropZone = document.getElementById('drop-zone');
const dropZoneText = document.getElementById('drop-zone-text');


// -------------------------------
// ✅ HANDLE FILE UPLOAD (your original logic)
// -------------------------------

const handleFile = (files) => {
    if (files.length) {
        const file = files[0];
        
        if (!file.type.startsWith('image/')) {
            dropZoneText.innerHTML = '<span class="text-red-600 font-semibold">Please upload a valid image file.</span>';
            imageDataUrl = null;
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function (e) {
            imageDataUrl = e.target.result;

            // ✅ Store background in localStorage
            localStorage.setItem("selectedBG", imageDataUrl);

            dropZoneText.innerHTML = `Image selected: <span class="font-semibold text-gray-800">${file.name}</span>`;
            dropZone.classList.remove('border-gray-400');
            dropZone.classList.add('border-green-500', 'bg-green-50/50');
        };
        reader.readAsDataURL(file);
    }
    
    dropZone.classList.remove('border-yellow-700', 'bg-yellow-50');
};


// -------------------------------
// ✅ DRAG & DROP EVENTS (your original)
// -------------------------------

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('border-yellow-700', 'bg-yellow-50');
    dropZoneText.textContent = 'Drop the image now!';
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-yellow-700', 'bg-yellow-50');
    dropZoneText.textContent = 'Click here or Drag & Drop your image file';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files);
});

dropZone.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', function () {
    handleFile(this.files);
});


// -------------------------------
// ✅ NEW FEATURE:
// ✅ PREDEFINED BACKGROUND SELECTION
// -------------------------------
// Works for the BG tiles in the selector page

document.querySelectorAll(".BG img").forEach(img => {
    img.addEventListener("click", () => {
        localStorage.setItem("selectedBG", img.src);
        alert("✅ Background Selected!");
    });
});


// -------------------------------
// ✅ YOUR ORIGINAL FORM SUBMISSION LOGIC
// -------------------------------

const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString + 'T00:00:00'); 
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const data = {
        partner1: document.getElementById('partner1').value,
        partner2: document.getElementById('partner2').value,
        date: formatDate(document.getElementById('date').value),
        venueName: document.getElementById('venue-name').value,
        venueAddress: document.getElementById('venue-address').value.replace(/\n/g, '<br>'),
        rsvpDeadline: formatDate(document.getElementById('rsvp-deadline').value),
        rsvpEmail: document.getElementById('rsvp-email').value,
        imageDataStatus: imageDataUrl ? 'Image Uploaded' : 'No Image Provided',
        imageData: imageDataUrl
    };

    // ✅ ALSO SAVE ALL FORM DATA IN localStorage for preview page
    localStorage.setItem("weddingData", JSON.stringify(data));

    let imageSummaryHtml = `<li><strong class="text-gray-900">Background Image:</strong> ${data.imageDataStatus}</li>`;
    
    if (data.imageData) {
        imageSummaryHtml += `
            <li class="mt-2 flex items-center">
                <span class="text-gray-900 mr-2">Preview:</span>
                <img src="${data.imageData}" alt="Uploaded Preview" class="w-16 h-12 object-cover rounded-md shadow-md border border-gray-200" />
            </li>
        `;
    }

    summaryList.innerHTML = `
        <li><strong class="text-gray-900">Couple:</strong> ${data.partner1} & ${data.partner2}</li>
        <li><strong class="text-gray-900">Wedding Date:</strong> ${data.date}</li>
        <li><strong class="text-gray-900">Venue:</strong> ${data.venueName}</li>
        <li><strong class="text-gray-900">Address:</strong> ${data.venueAddress}</li>
        <li><strong class="text-gray-900">RSVP By:</strong> ${data.rsvpDeadline}</li>
        <li><strong class="text-gray-900">Contact:</strong> ${data.rsvpEmail}</li>
        ${imageSummaryHtml}
    `;

    formContainer.style.transition = 'opacity 0.5s ease-out';
    formContainer.style.opacity = '0';
    
    setTimeout(() => {
        formContainer.classList.add('hidden');
        formContainer.style.opacity = '1';
        successContainer.classList.remove('hidden');
        
        successContainer.style.transition = 'opacity 0.5s ease-in';
        successContainer.style.opacity = '0';
        setTimeout(() => {
            successContainer.style.opacity = '1';
        }, 10);
        
    }, 500); 
});
