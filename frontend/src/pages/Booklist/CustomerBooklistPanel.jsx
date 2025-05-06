import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Grid,
  Chip,
  Paper,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import SendIcon from '@mui/icons-material/Send';
import { toast } from 'react-toastify';

const CustomerBooklistPanel = () => {
  const [booklists, setBooklists] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [currentBooklist, setCurrentBooklist] = useState(null);
  const [newBooklist, setNewBooklist] = useState({ name: '', books: [''] });
  const [customerEmail, setCustomerEmail] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setCustomerEmail(decoded.sub);
        fetchBooklists(decoded.sub);
      } catch (error) {
        toast.error('Error decoding token');
      }
    }
  }, []);

  const fetchBooklists = async (email) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/booklists/my/${email}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });
      setBooklists(response.data);
    } catch (error) {
      toast.error('Error fetching booklists');
    }
  };

  const handleAddBooklist = async () => {
    try {
      await axios.post('http://localhost:8080/api/booklists/add', 
        {
          ...newBooklist,
          customerEmail,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        }
      );
      setOpenDialog(false);
      setNewBooklist({ name: '', books: [''] });
      fetchBooklists(customerEmail);
      toast.success('Booklist added successfully');
    } catch (error) {
      toast.error('Error adding booklist');
    }
  };

  const handleUpdateBooklist = async () => {
    try {
      await axios.put(`http://localhost:8080/api/booklists/update/${currentBooklist.id}`, 
        {
          name: currentBooklist.name,
          books: currentBooklist.books,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        }
      );
      setOpenEditDialog(false);
      fetchBooklists(customerEmail);
      toast.success('Booklist updated successfully');
    } catch (error) {
      toast.error('Error updating booklist');
    }
  };

  const handleDeleteBooklist = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/booklists/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });
      fetchBooklists(customerEmail);
      toast.success('Booklist deleted successfully');
    } catch (error) {
      toast.error('Error deleting booklist');
    }
  };

  const handleSubmitBooklist = async (id) => {
    try {
      await axios.post(`http://localhost:8080/api/booklists/submit/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });
      fetchBooklists(customerEmail);
      toast.success('Booklist submitted successfully');
    } catch (error) {
      toast.error('Error submitting booklist');
    }
  };

  const handleAddBookField = () => {
    setNewBooklist({ ...newBooklist, books: [...newBooklist.books, ''] });
  };

  const handleBookChange = (index, value) => {
    const updatedBooks = [...newBooklist.books];
    updatedBooks[index] = value;
    setNewBooklist({ ...newBooklist, books: updatedBooks });
  };

  const handleRemoveBookField = (index) => {
    const updatedBooks = newBooklist.books.filter((_, i) => i !== index);
    setNewBooklist({ ...newBooklist, books: updatedBooks });
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#E1E8EE', minHeight: '100vh' }}>
      <Paper elevation={0} sx={{ p: 3, mb: 4, bgcolor: 'white', borderRadius: 2, border: '1px solid #3E2723' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" sx={{ color: '#6D4C41', fontWeight: 'bold' }}>
            My Booklists
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{
              bgcolor: '#8D6E63',
              '&:hover': { bgcolor: '#5D4037' },
              borderRadius: 2,
              px: 3,
            }}
          >
            Add New Booklist
          </Button>
        </Box>

        <Grid container spacing={3}>
          {booklists.map((booklist) => (
            <Grid item xs={12} md={6} key={booklist.id}>
              <Card elevation={2} sx={{ height: '100%', borderRadius: 2, border: '1px solid #D7CCC8' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="h6" component="h2" gutterBottom sx={{ color: '#5D4037' }}>
                      {booklist.name}
                    </Typography>
                    <Box>
                      <IconButton
                        onClick={() => {
                          setCurrentBooklist(booklist);
                          setOpenEditDialog(true);
                        }}
                        size="small"
                        sx={{ color: '#8D6E63' }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteBooklist(booklist.id)}
                        size="small"
                        sx={{ color: '#5D4037' }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <Chip
                    label={booklist.status}
                    color={booklist.status === 'PENDING' ? 'warning' : 'success'}
                    size="small"
                    sx={{ mb: 2, bgcolor: booklist.status === 'PENDING' ? '#F5DEB3' : '#D7CCC8' }}
                  />

                  <List dense>
                    {booklist.books.map((book, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemText
                          primary={book}
                          sx={{
                            '& .MuiListItemText-primary': {
                              fontSize: '0.9rem',
                              color: '#5D4037',
                            },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Divider sx={{ my: 2, borderColor: '#D7CCC8' }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: '#8D6E63' }}>
                      Submitted: {new Date(booklist.submittedDate).toLocaleDateString()}
                    </Typography>
                    <Button
                      variant="contained"
                      endIcon={<SendIcon />}
                      onClick={() => handleSubmitBooklist(booklist.id)}
                      disabled={booklist.status !== 'PENDING'}
                      sx={{
                        bgcolor: '#8D6E63',
                        '&:hover': { bgcolor: '#5D4037' },
                        '&.Mui-disabled': { bgcolor: '#D7CCC8' },
                      }}
                    >
                      Submit
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Add Booklist Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#8D6E63', color: 'white' }}>Add New Booklist</DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <TextField
            fullWidth
            label="Booklist Name"
            value={newBooklist.name}
            onChange={(e) => setNewBooklist({ ...newBooklist, name: e.target.value })}
            margin="normal"
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#8D6E63' },
                '&:hover fieldset': { borderColor: '#5D4037' },
                '&.Mui-focused fieldset': { borderColor: '#5D4037' },
              },
              '& .MuiInputLabel-root': { color: '#6D4C41' },
            }}
          />
          {newBooklist.books.map((book, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <TextField
                fullWidth
                label={`Book ${index + 1}`}
                value={book}
                onChange={(e) => handleBookChange(index, e.target.value)}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#8D6E63' },
                    '&:hover fieldset': { borderColor: '#5D4037' },
                    '&.Mui-focused fieldset': { borderColor: '#5D4037' },
                  },
                  '& .MuiInputLabel-root': { color: '#6D4C41' },
                }}
              />
              {index > 0 && (
                <IconButton onClick={() => handleRemoveBookField(index)} sx={{ color: '#5D4037' }}>
                  <DeleteIcon />
                </IconButton>
              )}
            </Box>
          ))}
          <Button
            startIcon={<AddIcon />}
            onClick={handleAddBookField}
            sx={{ mt: 2, color: '#8D6E63' }}
          >
            Add Another Book
          </Button>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: '#6D4C41' }}>Cancel</Button>
          <Button
            onClick={handleAddBooklist}
            variant="contained"
            sx={{ bgcolor: '#8D6E63', '&:hover': { bgcolor: '#5D4037' } }}
          >
            Add Booklist
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Booklist Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#8D6E63', color: 'white' }}>Edit Booklist</DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <TextField
            fullWidth
            label="Booklist Name"
            value={currentBooklist?.name || ''}
            onChange={(e) => setCurrentBooklist({ ...currentBooklist, name: e.target.value })}
            margin="normal"
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#8D6E63' },
                '&:hover fieldset': { borderColor: '#5D4037' },
                '&.Mui-focused fieldset': { borderColor: '#5D4037' },
              },
              '& .MuiInputLabel-root': { color: '#6D4C41' },
            }}
          />
          {currentBooklist?.books.map((book, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <TextField
                fullWidth
                label={`Book ${index + 1}`}
                value={book}
                onChange={(e) => {
                  const updatedBooks = [...currentBooklist.books];
                  updatedBooks[index] = e.target.value;
                  setCurrentBooklist({ ...currentBooklist, books: updatedBooks });
                }}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#8D6E63' },
                    '&:hover fieldset': { borderColor: '#5D4037' },
                    '&.Mui-focused fieldset': { borderColor: '#5D4037' },
                  },
                  '& .MuiInputLabel-root': { color: '#6D4C41' },
                }}
              />
              {index > 0 && (
                <IconButton
                  onClick={() => {
                    const updatedBooks = currentBooklist.books.filter((_, i) => i !== index);
                    setCurrentBooklist({ ...currentBooklist, books: updatedBooks });
                  }}
                  sx={{ color: '#5D4037' }}
                >
                  <DeleteIcon />
                </IconButton>
              )}
            </Box>
          ))}
          <Button
            startIcon={<AddIcon />}
            onClick={() => {
              setCurrentBooklist({
                ...currentBooklist,
                books: [...currentBooklist.books, ''],
              });
            }}
            sx={{ mt: 2, color: '#8D6E63' }}
          >
            Add Another Book
          </Button>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenEditDialog(false)} sx={{ color: '#6D4C41' }}>Cancel</Button>
          <Button
            onClick={handleUpdateBooklist}
            variant="contained"
            sx={{ bgcolor: '#8D6E63', '&:hover': { bgcolor: '#5D4037' } }}
          >
            Update Booklist
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CustomerBooklistPanel;