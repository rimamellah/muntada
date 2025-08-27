import React from 'react';
import {
  Paper, Box, Typography, Grid, Divider, Avatar, IconButton, Button,Chip
} from '@mui/material';

import {
  Search as SearchIcon,
  Add as AddIcon,
  FavoriteBorder,
  Visibility,
  ChatBubbleOutline,
} from "@mui/icons-material";
export default function Filecard({ post }) {
  return (
  <Paper
      elevation={0}
      sx={{
        borderRadius: 2,
        border: "1px solid rgba(0,0,0,0.08)",
        p: 2.5,
        mb: 2.5,
        bgcolor: "#fff",
      }}
    >
      <Box sx={{ display: "flex", gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 1 }}>
            <Avatar sx={{ width: 48, height: 48 }}>{post.author[0]}</Avatar>
            <Box>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {post.title}
                </Typography>
                <Chip label="مهم" size="small" sx={{ borderRadius: 1 }} />
              </Box>
              <Typography variant="caption" color="text.secondary">
                {post.author} · قبل ساعتين · طالب مساعدة
              </Typography>
            </Box>
          </Box>

          <Typography sx={{ mt: 2, color: "text.secondary" }}>{post.excerpt}</Typography>

          <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
            {post.tags.map((t) => (
              <Chip key={t} label={t} size="small" variant="outlined" />
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <IconButton size="small" aria-label="likes">
                  <FavoriteBorder />
                </IconButton>
                <Typography variant="body2">{post.likes} اعجاب</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Visibility fontSize="small" />
                <Typography variant="body2">{post.views} مشاهدة</Typography>
              </Box>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <ChatBubbleOutline fontSize="small" />
                <Typography variant="body2">{post.replies} رد</Typography>
              </Box>
            </Box>
            <Button size="small" variant="text">
              عرض
            </Button>
          </Box>
        </Box>
      </Box>
    </Paper>   
  );
}