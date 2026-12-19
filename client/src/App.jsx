import { Route, Routes ,Navigate} from "react-router-dom"
import Login from "./page/login"
import Register from "./page/Register"
import AdminDashboard from "./page/admin/admindashboard"
import AgentDashboard from "./page/agent/agentdashboard"
import UserDashboard from "./page/user/userdashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import Tickets from "./page/admin/Tickets/TicketsList"
import Users from "./page/admin/Users/UserListe"
import Agents from "./page/admin/Users/AgentList"
import CreateAgent from "./page/admin/Users/CreateAgent"
import TicketsListe from "./page/agent/Tickets/TicketsList"
import Intervention from "./page/agent/Interventions/intervention"
import CreateTicket from "./page/user/Tickets/CreateTicket"
import MesTickets from "./page/user/Tickets/MesTickets"
import MyProfile from "./page/Profile/profile"
function App(){
  return (
    <>
    <Routes>
      <Route path="/" element={<Navigate to="/login"/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>

      <Route path="/admin/dashboard" 
      element={
        <ProtectedRoute role="admin">
          <AdminDashboard/>
        </ProtectedRoute>
      }/>
      <Route path="/admin/tickets"
      element={
        <ProtectedRoute role="admin">
          <Tickets/>
        </ProtectedRoute>
      }
      />

      <Route path="/admin/users"
      element={
        <ProtectedRoute role="admin">
          <Users/>
        </ProtectedRoute>
      }
      />
      <Route path="/admin/agents"
      element={
        <ProtectedRoute role="admin">
          <Agents/>
        </ProtectedRoute>
      }
      />
      <Route path="/admin/CreateAgent"
      element={
        <ProtectedRoute role="admin">
          <CreateAgent/>
        </ProtectedRoute>
      }
      />
      <Route path="/admin/profile"
      element={
        <ProtectedRoute role="admin">
          <MyProfile/>
        </ProtectedRoute>
      }
      />

      <Route  path="/agent/dashboard"
      element={
        <ProtectedRoute role="agent">
          <AgentDashboard/>
        </ProtectedRoute>
      }/>

      <Route path="/agent/tickets"
      element={
        <ProtectedRoute role="agent">
          <TicketsListe/>
        </ProtectedRoute>
      }
      />

      <Route path="/agent/interventions"
      element={
        <ProtectedRoute role="agent">
          <Intervention/>
        </ProtectedRoute>
      }
      />

      <Route path="/agent/profile"
      element={
        <ProtectedRoute role="agent">
          <MyProfile/>
        </ProtectedRoute>
      }
      />

      <Route path="/user/dashboard"
      element={
        <ProtectedRoute role="user">
          <UserDashboard/>
        </ProtectedRoute>
      }/>

      <Route path="/user/create-ticket"
      element={
        <ProtectedRoute role="user">
          <CreateTicket/>
        </ProtectedRoute>
      }
      />

      <Route path="/user/MesTickets"
        element={
          <ProtectedRoute role="user">
            <MesTickets/>
          </ProtectedRoute>
        }
      />

      <Route path="/user/profile"
      element={
        <ProtectedRoute role="user">
          <MyProfile/>
        </ProtectedRoute>
      }
      />


    </Routes>
    </>
  )
}
export default App