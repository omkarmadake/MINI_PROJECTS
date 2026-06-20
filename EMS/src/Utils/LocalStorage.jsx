const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Finish report",
        description: "Complete the quarterly report and submit it to management.",
        date: "2025-05-25",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team meeting",
        description: "Attend the weekly team sync meeting.",
        date: "2025-05-26",
        category: "Meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix login bug",
        description: "Resolve login issue reported by QA team.",
        date: "2025-05-24",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Update documentation",
        description: "Revise outdated API documentation.",
        date: "2025-05-23",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create test cases",
        description: "Write test cases for the new feature.",
        date: "2025-05-25",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Research performance tools",
        description: "Explore tools to monitor app performance.",
        date: "2025-05-27",
        category: "Research",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review teammate's pull request.",
        date: "2025-05-22",
        category: "Review",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Design login UI",
        description: "Create a new design for the login screen.",
        date: "2025-05-28",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Refactor codebase",
        description: "Clean up and optimize legacy code.",
        date: "2025-05-26",
        category: "Refactoring",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Prepare demo",
        description: "Set up a product demo for stakeholders.",
        date: "2025-05-27",
        category: "Presentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Deploy app",
        description: "Deploy latest version to production.",
        date: "2025-05-24",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Create backup plan",
        description: "Set up and test data backup procedures.",
        date: "2025-05-25",
        category: "Maintenance",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Monitor logs",
        description: "Track application logs for errors.",
        date: "2025-05-26",
        category: "Monitoring",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Update changelog",
        description: "Write changelog for the new release.",
        date: "2025-05-22",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Plan sprint",
        description: "Create and prioritize tasks for the next sprint.",
        date: "2025-05-28",
        category: "Planning",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Conduct interviews",
        description: "Interview two frontend developer candidates.",
        date: "2025-05-26",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Optimize queries",
        description: "Improve the performance of SQL queries.",
        date: "2025-05-24",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  }
];


const admin = [
  { id: 1, email: "admin@example.com", password: "123" }
];


export const setLocalStorage = ()=>{
      localStorage.setItem("employees",JSON.stringify(employees))
      localStorage.setItem("admin",JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
  const employees=JSON.parse(localStorage.getItem('employees'))
  const admin=JSON.parse(localStorage.getItem('admin'))

  return {employees,admin}
}