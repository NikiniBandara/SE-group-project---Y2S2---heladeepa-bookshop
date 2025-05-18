package com.example.demo.service;

import com.example.demo.entity.BookItem;
import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class OCRService {
    public String extractText(MultipartFile image) {
        ITesseract tesseract = new Tesseract();
        tesseract.setDatapath("C:\\Users\\sithi\\Desktop\\SE_Proj\\tessdata");
        tesseract.setLanguage("eng+sin");
        try {
            File tempFile = File.createTempFile("ocr-upload-",image.getOriginalFilename());
            image.transferTo(tempFile);
            String text = tesseract.doOCR(tempFile);
            tempFile.delete();
            return text;
        }catch (IOException | TesseractException e) {
            e.printStackTrace();
            return "Error: " + e.getMessage();
        }

    }

    public List<BookItem> parseBookItems(String rawText) {
        List<BookItem> bookItems = new ArrayList<>();
        String[] lines = rawText.split("\n");
        Pattern pattern = Pattern.compile("(.+?)[\\s\\-x\\.\\(]*([0-9]+)[\\)]*\\s*$");
        for (String line : lines) {
            String cleaned = line.trim();
            if (cleaned.isEmpty()) {
                continue;
            }
            Matcher matcher = pattern.matcher(cleaned);
            if (matcher.find()) {
                String title = matcher.group(1).trim();
                int quantity = Integer.parseInt(matcher.group(2).trim());
                bookItems.add(new BookItem(title, quantity));
            } else {
                bookItems.add(new BookItem(cleaned, 1));
            }
        }
        return bookItems;
    }
}
