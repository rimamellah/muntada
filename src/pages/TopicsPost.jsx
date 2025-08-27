import React, { useState, useRef } from "react";
import { Box,Button,MenuItem,Select,TextField,Typography,IconButton,Stack} from "@mui/material";
import { InsertPhoto, OndemandVideo, FormatBold, FormatItalic, FormatUnderlined } from "@mui/icons-material";
import Heder from "../componets/Heder";
const TopicsPost = () => {
  const [title, setTitle] = useState("");
  const [, setContent] = useState("");
  const [section, setSection] = useState("");
  const [tags, setTags] = useState("");
  const contentRef = useRef(null);

  const handleFormat = (command) => {
    document.execCommand(command, false, null);
  };

  const handleMediaUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const mediaTag =
          type === "image"
            ? <img src="${reader.result}" alt="" style="max-width: 100%; margin: 10px 0;" />
            : <video controls style="max-width: 100%; margin: 10px 0;"><source src="${reader.result}" type="${file.type}" /></video>;
        contentRef.current.innerHTML += mediaTag;
        setContent(contentRef.current.innerHTML);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const fullContent = contentRef.current.innerHTML;
    console.log("Post submitted:", {
      title,
      content: fullContent,
      section,
      tags,
    });
  };

  return (
    <>
    <Heder title="الصفحة الرئيسية" lin="/" tit="رجوع" li="/Topics"/>
    <Box p={3} dir="rtl"  mx={8} mt={2} mb={2} sx={{backgroundColor:"#a1ceffff"}}>
      <Typography variant="h4" mb={2} fontWeight="bold" color="primary">
        انشاء مشاركة جديد
      </Typography>

      <TextField
        fullWidth
        label="عنوان مشاركة"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        margin="normal"
      />

      <Box border={1} borderColor="grey.300" borderRadius={2} p={2} mb={2}>
        <Stack direction="row" spacing={1} mb={1}>
          <IconButton onClick={() => handleFormat("bold")}> <FormatBold /> </IconButton>
          <IconButton onClick={() => handleFormat("italic")}> <FormatItalic /> </IconButton>
          <IconButton onClick={() => handleFormat("underline")}> <FormatUnderlined /> </IconButton>

          <IconButton component="label">
            <InsertPhoto />
            <input hidden type="file" accept="image/*" onChange={(e) => handleMediaUpload(e, "image")} />
          </IconButton>

          <IconButton component="label">
            <OndemandVideo />
            <input hidden type="file" accept="video/*" onChange={(e) => handleMediaUpload(e, "video")} />
          </IconButton>
        </Stack>

        <Box
          contentEditable
          ref={contentRef}
          onInput={(e) => setContent(e.currentTarget.innerHTML)}
          sx={{
            minHeight: 150,
            border: "1px solid #ccc",
            borderRadius: 1,
            p: 1,
            fontSize: "1rem",
            outline: "none",
            backgroundColor: "#fff",
             direction: "rtl"
          }}
        ></Box>
      </Box>

      <Select
        fullWidth
        value={section}
        onChange={(e) => setSection(e.target.value)}
        displayEmpty
        sx={{ mb: 2, textAlign: "right", direction: "rtl" }}
      >
        <MenuItem value="" disabled>
          اختر القسم
        </MenuItem>
        <MenuItem value="برمجة">برمجة</MenuItem>
        <MenuItem value="تعليم">تعليم</MenuItem>
        <MenuItem value="تقنية">تقنية</MenuItem>
      </Select>

      <TextField
        fullWidth
        label="الوسوم"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        helperText="مثال : برمجة, تعليم, تقنية"
        margin="normal"
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        sx={{ mt: 2 ,display:"flex",justifySelf:"center",px:5}}
      >
        نشر الموضوع
      </Button>
    </Box>
    </>
    
  );
};

export default TopicsPost;