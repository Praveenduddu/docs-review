import mammoth from 'mammoth';
import JSZip from 'jszip';

export async function processFile(file) {
    const fileType = file.type;

    if (fileType === 'application/pdf') {
        return await processPDF(file);
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        return await processDOCX(file);
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
        return await processPPTX(file);
    } else {
        throw new Error('Unsupported file type');
    }
}

async function processPDF(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            // Remove data URL prefix to get raw base64
            const base64 = reader.result.split(',')[1];
            resolve({
                type: 'pdf',
                content: base64,
                mimeType: 'application/pdf'
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

async function processDOCX(file) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return {
        type: 'text',
        content: result.value,
        mimeType: 'text/plain'
    };
}

async function processPPTX(file) {
    const zip = await JSZip.loadAsync(file);
    let textContent = "";

    // PPTX slides are usually stored in ppt/slides/slide*.xml
    const slideFiles = Object.keys(zip.files).filter(fileName =>
        fileName.match(/ppt\/slides\/slide\d+\.xml/)
    );

    // Sort slides to maintain order (slide1, slide2, etc.)
    // Simple sort might fail on slide1 vs slide10, so we extract numbers
    slideFiles.sort((a, b) => {
        const numA = parseInt(a.match(/slide(\d+)\.xml/)[1]);
        const numB = parseInt(b.match(/slide(\d+)\.xml/)[1]);
        return numA - numB;
    });

    for (const fileName of slideFiles) {
        const slideXml = await zip.file(fileName).async("string");
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(slideXml, "text/xml");

        // Extract text from <a:t> elements (text body)
        const textNodes = xmlDoc.getElementsByTagName("a:t");
        let slideText = "";
        for (let i = 0; i < textNodes.length; i++) {
            slideText += textNodes[i].textContent + " ";
        }

        textContent += `[Slide ${fileName}]\n${slideText}\n\n`;
    }

    return {
        type: 'text',
        content: textContent,
        mimeType: 'text/plain'
    };
}
