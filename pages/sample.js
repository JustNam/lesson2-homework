import { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  TextField,
  Stack,
  Chip,
  Switch,
  FormControlLabel,
} from '@mui/material';

export default function Sample() {

  // ─── State variables ─────────────────────────────────────────────────────────
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [tags, setTags] = useState(['react', 'mui']);
  // ─────────────────────────────────────────────────────────────────────────────

  // ─── Handlers ────────────────────────────────────────────────────────────────
  function handleIncrement() {
    setCount(count + 1);
  }

  function handleReset() {
    setCount(0);
  }

  function handleAddTag() {
    if (name.trim() === '') return;
    setTags([...tags, name.trim()]);
    setName('');
  }

  function handleDeleteTag(tagToRemove) {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  }
  // ─────────────────────────────────────────────────────────────────────────────

  // ─── JSX ─────────────────────────────────────────────────────────────────────
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: darkMode ? '#121212' : '#f5f5f5',
        color: darkMode ? '#fff' : '#000',
        p: 4,
        transition: 'background 0.3s',
      }}
    >
      <Typography variant="h4" gutterBottom>
        Sample Page
      </Typography>

      {/* ── Toggle ───────────────────────────────────────────────────────────── */}
      <FormControlLabel
        control={
          <Switch
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
        }
        label="Dark mode"
      />

      {/* ── Counter ──────────────────────────────────────────────────────────── */}
      <Box sx={{ my: 4 }}>
        <Typography variant="h6" gutterBottom>
          Counter: {count}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={handleIncrement}>
            Increment
          </Button>
          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Stack>
      </Box>

      {/* ── Tag input ────────────────────────────────────────────────────────── */}
      <Box sx={{ my: 4 }}>
        <Typography variant="h6" gutterBottom>
          Tags
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField
            label="New tag"
            size="small"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
          />
          <Button variant="contained" onClick={handleAddTag}>
            Add
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              onDelete={() => handleDeleteTag(tag)}
              color="primary"
              variant="outlined"
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
  // ─────────────────────────────────────────────────────────────────────────────
}
