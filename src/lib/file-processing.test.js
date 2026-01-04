import { describe, it, expect, vi } from 'vitest';
import { processFile } from '../lib/file-processing';
import mammoth from 'mammoth';
import JSZip from 'jszip';

// Mock dependencies
vi.mock('mammoth');
vi.mock('jszip');

describe('processFile', () => {
    it('should throw error for unsupported file types', async () => {
        const file = new File(['content'], 'test.txt', { type: 'text/plain' });
        await expect(processFile(file)).rejects.toThrow('Unsupported file type');
    });

    it('should process PDF files', async () => {
        const file = new File(['pdf content'], 'test.pdf', { type: 'application/pdf' });

        // Mock FileReader
        class MockFileReader {
            readAsDataURL() {
                this.result = 'data:application/pdf;base64,mockbase64content';
                // Simulate async onload
                setTimeout(() => {
                    if (this.onload) this.onload();
                }, 0);
            }
        }

        window.FileReader = MockFileReader;

        const result = await processFile(file);

        expect(result).toEqual({
            type: 'pdf',
            content: 'mockbase64content',
            mimeType: 'application/pdf'
        });
    });

    it('should process DOCX files', async () => {
        const file = new File(['docx content'], 'test.docx', {
            type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        });

        // Mock arrayBuffer since jsdom File doesn't implement it fully or we want to control it
        file.arrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8));

        mammoth.extractRawText.mockResolvedValue({ value: 'Extracted Text' });

        const result = await processFile(file);

        expect(result).toEqual({
            type: 'text',
            content: 'Extracted Text',
            mimeType: 'text/plain'
        });
    });
});
