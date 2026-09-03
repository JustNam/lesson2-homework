import { useState } from "react";
import {
  Box,
  Stack,
  Button,
  IconButton,
  Typography,
  TextField,
  Divider,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import AddIcon from "@mui/icons-material/Add";

export default function Home() {
  // ─── STEP 1: Add your state variables here ───────────────────────────────────
  // Use this area for state that belongs to this component.
  // Example: const [name, setName] = useState('');

  const [title, setTitle] = useState("Đây là tên của plan");
  const [questions, setQuestions] = useState([
    {
      researchQuestion: "Đây là câu hỏi research",
      interviewQuestions: [
        "Đây là câu hỏi phỏng vấn số 1",
        "Đây là câu hỏi phỏng vấn số 2",
      ],
    },
  ]);

  // ─────────────────────────────────────────────────────────────────────────────

  // ─── STEP 2: Add your handler functions here ─────────────────────────────────
  // Example:
  // function handleClick() {
  //   setCount(count + 1);
  // }
  function updateTitleChange(e) {
    setTitle(e.target.value);
  }

  function updateResearchQuestion(qIndex, value) {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      if (i === qIndex) {
        let updatedQuestion = {
          id: questions[i].id,
          researchQuestion: value,
          interviewQuestions: questions[i].interviewQuestions,
        };
        newQuestions.push(updatedQuestion);
      } else {
        newQuestions.push(questions[i]);
      }
    }
    setQuestions(newQuestions);
  }

  function deleteResearchQuestion(qIndex) {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      if (i !== qIndex) {
        newQuestions.push(questions[i]);
      }
    }
    setQuestions(newQuestions);
  }

  function updateInterviewQuestion(qIndex, subIndex, value) {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      if (i !== qIndex) {
        newQuestions.push(questions[i]);
        continue;
      }
      let newSubQuestions = [];
      for (let j = 0; j < questions[i].interviewQuestions.length; j++) {
        if (j === subIndex) {
          newSubQuestions.push(value);
        } else {
          newSubQuestions.push(questions[i].interviewQuestions[j]);
        }
      }
      let updatedQuestion = {
        id: questions[i].id,
        researchQuestion: questions[i].researchQuestion,
        interviewQuestions: newSubQuestions,
      };
      newQuestions.push(updatedQuestion);
    }
    setQuestions(newQuestions);
  }

  function deleteInterviewQuestion(qIndex, subIndex) {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      if (i !== qIndex) {
        newQuestions.push(questions[i]);
        continue;
      }
      let newSubQuestions = [];
      for (let j = 0; j < questions[i].interviewQuestions.length; j++) {
        if (j !== subIndex) {
          newSubQuestions.push(questions[i].interviewQuestions[j]);
        }
      }
      let updatedQuestion = {
        id: questions[i].id,
        researchQuestion: questions[i].researchQuestion,
        interviewQuestions: newSubQuestions,
      };
      newQuestions.push(updatedQuestion);
    }
    setQuestions(newQuestions);
  }

  function addInterviewQuestion(qIndex) {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      if (i !== qIndex) {
        newQuestions.push(questions[i]);
        continue;
      }
      let newSubQuestions = [];
      for (let j = 0; j < questions[i].interviewQuestions.length; j++) {
        newSubQuestions.push(questions[i].interviewQuestions[j]);
      }
      newSubQuestions.push("");
      let updatedQuestion = {
        id: questions[i].id,
        researchQuestion: questions[i].researchQuestion,
        interviewQuestions: newSubQuestions,
      };
      newQuestions.push(updatedQuestion);
    }
    setQuestions(newQuestions);
  }

  function addQuestion() {
    let newQuestions = [];
    for (let i = 0; i < questions.length; i++) {
      newQuestions.push(questions[i]);
    }
    let newQuestion = {
      id: Date.now(),
      researchQuestion: "",
      interviewQuestions: [],
    };
    newQuestions.push(newQuestion);
    setQuestions(newQuestions);
  }

  // ─────────────────────────────────────────────────────────────────────────────

  return (
    // ── STEP 3: Write your JSX here ─────────────────────────────────────── */
    /* Use MUI components or plain HTML elements.                             */
    /* Example:                                                               */
    /*   <button onClick={handleClick}>Click me</button>                     */
    /*   <p>{count}</p>                                                       */

    <Box sx={{ p: 4, maxWidth: 720 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Research Plan
      </Typography>
      <TextField
        fullWidth
        value={title}
        onChange={updateTitleChange}
        sx={{ mb: 3 }}
      />

      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" sx={{ mb: 2 }}>
        Research Questions
      </Typography>

      <Stack spacing={2}>
        {questions.map((q, qIndex) => (
          <Box
            key={q.id}
            sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Box
                sx={{
                  width: 22,
                  height: 22,
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  flexShrink: 0,
                }}
              >
                {qIndex + 1}
              </Box>
              <TextField
                fullWidth
                variant="standard"
                InputProps={{
                  disableUnderline: false,
                  sx: { fontWeight: 600 },
                }}
                value={q.researchQuestion}
                onChange={(e) => updateResearchQuestion(qIndex, e.target.value)}
              />
              <IconButton
                size="small"
                aria-label="Xóa câu hỏi chính"
                onClick={() => deleteResearchQuestion(qIndex)}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block", mt: 2, mb: 1 }}
            >
              Interview questions
            </Typography>

            <Stack spacing={1}>
              {q.interviewQuestions.map((sub, subIndex) => (
                <Stack
                  key={subIndex}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                >
                  <TextField
                    fullWidth
                    variant="standard"
                    value={sub}
                    onChange={(e) =>
                      updateInterviewQuestion(qIndex, subIndex, e.target.value)
                    }
                  />
                  <IconButton
                    size="small"
                    aria-label="Xóa interview question"
                    onClick={() => deleteInterviewQuestion(qIndex, subIndex)}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}

              <Button
                size="small"
                startIcon={<AddIcon fontSize="small" />}
                onClick={() => addInterviewQuestion(qIndex)}
                sx={{ alignSelf: "flex-start", color: "text.secondary" }}
              >
                Add
              </Button>
            </Stack>
          </Box>
        ))}
      </Stack>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={addQuestion}
        sx={{ mt: 3, bgcolor: "#1a1a1a", "&:hover": { bgcolor: "#000" } }}
      >
        Add Question
      </Button>
    </Box>
  );
}
/* ────────────────────────────────────────────────────────────────────── */
