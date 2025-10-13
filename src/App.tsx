import './App.css';
import { TaskProvider } from './context/TaskContext';
import { TaskDashboard } from './components/TaskDashboard';

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <header className="app-header">
          <h1>Task Management Dashboard!</h1>
        </header>
        <TaskDashboard />
      </div>
    </TaskProvider>
  );
}

export default App;
