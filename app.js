const imageURL = document.querySelector('#image-url');
const imageFileInput = document.querySelector('#image-file');
const topText = document.querySelector('#top-text');
const bottomText = document.querySelector('#bottom-text');
const genBtn = document.querySelector('#generate-button');
const newMemesDiv = document.querySelector('#generated-memes');


// === Button to Generate Memes===//
genBtn.addEventListener('click', function(e) {
    e.preventDefault();

    const imageFile = imageFileInput.files[0];
    let url;

    if (imageFile) {
        url=URL.createObjectURL(imageFile);
    } else {
        url = imageURL.value.trim();
    }

    const top = topText.value.trim();
    const bottom = bottomText.value.trim();

    // ===Account for Empty Input Fields (Accounting for Spaces)=== //
    if(!url) {
        return alert('You must upload a valid image file or enter a valid image URL');
    } else if (!top) {
        return alert('Must have input in "Top Text"');
    } else if (!bottom) {
        return alert('Must have input in "Bottom Text"');
    }

    // ===Creating the Meme=== //
    const generatedMeme = document.createElement('div');
    generatedMeme.classList.add('meme');
    const memeContent = document.createElement('div');
    memeContent.classList.add('meme-content');

    const image = document.createElement('img');
    image.src = url;
    image.alt = 'User-generated image for meme';

    const topLine = document.createElement('p');
    topLine.classList.add('top-line');
    topLine.innerText = top;

    const bottomLine = document.createElement('p');
    bottomLine.classList.add('bottom-line');
    bottomLine.innerText = bottom;

    const removeButton = document.createElement('button');
    removeButton.innerText = "Remove Meme";
    removeButton.classList.add('remove-meme-button');

    // ===Putting the Pieces Together=== //
    memeContent.appendChild(image);
    memeContent.appendChild(topLine);
    memeContent.appendChild(bottomLine);
    
    generatedMeme.appendChild(memeContent);
    generatedMeme.appendChild(removeButton);

    newMemesDiv.appendChild(generatedMeme);

    // ===Clearing Input Fields=== //
    imageURL.value = "";
    imageFileInput.value = "";
    topText.value = "";
    bottomText.value = "";
});

// ===Button to Remove Generated Memes=== //
newMemesDiv.addEventListener('click', function(e) {
    if(e.target.classList.contains('remove-meme-button')) {
        e.preventDefault();
        
        const parentDiv = e.target.parentElement;
        parentDiv.classList.add('fade-out');

        //Used Google to figure out how to add in a transition so the removed meme fades out rather than just disappearing
        setTimeout(() => {
            parentDiv.remove();
        }, 300);
    }
});
