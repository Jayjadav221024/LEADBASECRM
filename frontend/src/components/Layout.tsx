import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout(){ const { logout, user } = useAuth(); const navigate = useNavigate(); return <><AppBar position="static"><Toolbar><Typography variant="h6" sx={{ flexGrow: 1 }}>Lead CRM</Typography><Button color="inherit" component={Link} to="/">Dashboard</Button><Button color="inherit" component={Link} to="/leads">Leads</Button><Typography sx={{ mx: 2 }}>{user?.name}</Typography><Button color="inherit" onClick={() => { logout(); navigate('/login'); }}>Logout</Button></Toolbar></AppBar><Container sx={{ py: 3 }} maxWidth="xl"><Outlet /></Container></>; }
