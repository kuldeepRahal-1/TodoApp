import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import React, {useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import IndeterminateCheckBoxIcon from '@mui/icons-material/IndeterminateCheckBox';
import CancelIcon from '@mui/icons-material/Cancel';
function App() {
  const [todos, setTodos] = useState(()=>{
    try {
      const stored=JSON.parse(localStorage.getItem("todos"))
      return Array.isArray(stored)?stored:[]  //converting into array
    } catch {
      return[];
    }
  });
    const [formData, setFormData] = useState({ task: "", category: "" });
  const [editId,setEditId]=useState(null);
//add 
  const handleAdd = () => {
    if(formData.task===""||formData.category===""){
      return;
    }
    if(editId){
     const updated=todos.map((t)=>t.id===editId?{...t,...formData}:t)
     setTodos(updated);
     localStorage.setItem("todos",JSON.stringify(updated))
      setEditId(null);
      setFormData({ task: "", category: "" });
    }else{
      let obj = {
      id: uuidv4(),
      task: formData.task,
      category: formData.category,
      complete:false,
    };
    setTodos((prev) =>{ 
      const updated= [...prev, obj];
      localStorage.setItem("todos",JSON.stringify(updated))
      return updated;
    });
    setFormData({ task: "", category: "" });
    }
  };
//handle form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
//delete
  const handleDelete=(id)=>{
    setTodos((prev)=>{
      const updated=prev.filter((t)=>t.id!==id)
      localStorage.setItem("todos",JSON.stringify(updated));
      return updated;
    })
  }
//edit 
  const handleEdit=(todo)=>{
    setEditId(todo.id);
    setFormData({...todo});
  }
//cancel Edit
const cancelEdit=()=>{
  setEditId(null);
   setFormData({ task: "", category: "" });
  return;
}
//toggle
const handleToggle=(id)=>{
let update=todos.map((t)=>t.id===id?{...t,complete:!t.complete}:t);
setTodos(update)
localStorage.setItem("todos",JSON.stringify(update));
}
  return (
    <Container maxWidth="md" sx={{ height: "100vh" }}>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
        sx={{ height: "100%" }}
      >
        <Typography sx={{
    color: "#1976d2",        
    fontFamily: "'Roboto Mono', monospace", 
    fontWeight: 700,          
    letterSpacing: "2px",     
    textTransform: "uppercase", 
    mb: 3,                   
    px: 2,                    
    py: 1.5,                 
    bgcolor: "#e3f2fd",       
    borderRadius: 2,        
    boxShadow: 3,}}
     variant="h4" align="center">
          Todo App
        </Typography>
        <Box
          sx={{
            width: 400,
            height: 600,
            gap: 2,
            bgcolor: "white",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
            borderRadius: 2,
            p: 2,
          }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          flexDirection="column"
        >
            <List
               sx={{
            width:"100%",
            overflow:"auto",
            padding:2,
            borderRadius:1,
          }}
            >
            {todos.map((todo) => (
              <ListItem
                key={todo.id}
                sx={{
                  bgcolor: "#f5f5f5",
                  borderRadius: 1,
                  mb: 1,
                  boxShadow: 1,
                  transition:"0.3s",
                  "&:hover":{
                    bgcolor:"#e0e0e0",
                    boxShadow:3,
                    transform:"scale(1.02)"
                  }
                }}
              >
                <ListItemText primary={todo.task} secondary={todo.category} />
                <IconButton color="error" onClick={() => handleDelete(todo.id)}>
                  <DeleteIcon />
                </IconButton>
                <IconButton color="secondary" onClick={() => handleEdit(todo)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={()=>handleToggle(todo.id)}>
                  {todo.complete?<CheckBoxIcon sx={{ color: 'green', fontSize: 30 }}/>:<IndeterminateCheckBoxIcon sx={{ color: 'red', fontSize: 30 }}/>}
                </IconButton>
              </ListItem>
            ))}
          </List>
        
          <TextField
            name="task"
            onChange={handleChange}
            value={formData.task}
            label="Enter Task"
            variant="outlined"
            fullWidth
          />
          <TextField
            name="category"
            value={formData.category}
            label="Enter Category"
            onChange={handleChange}
            variant="outlined"
            fullWidth
          />
          <box>
            <IconButton>
            <AddIcon onClick={handleAdd}/>
          </IconButton>
         {
          editId? <IconButton>
             <CancelIcon onClick={cancelEdit}/>
          </IconButton>:""
         }
          </box>
        </Box>
      </Grid>
    </Container>
  );
}

export default App;


