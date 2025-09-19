// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";
// import dashboard from "../assets/images/dashbord.png"
// import  components from "../assets/images/components.png"
// import chart from "../assets/images/charts.png"
// import profile from "../assets/images/profile.png"
// import about from "../assets/images/about.png"
// import messages from "../assets/images/messages.png"
// import pro from "../assets/images/pro.png"
// import task from "../assets/images/task.png"
// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";




// function Dashboard() {
//   const [message, setMessage] = useState(""); // store welcome message
//   const navigate = useNavigate();             // navigation hook

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await api.get("/dashboard"); // fetch dashboard data
//         setMessage(res.data.message);
//       } catch (err: any) {
//         console.error(err);
//         navigate("/login");                     // redirect to login if unauthorized
//       }
//     };
//     fetchData();
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("access_token"); // remove JWT token
//     navigate("/login");                       // redirect to login
//   };

// // function for piechart

// const data = [
//   { name: "Completed", value: 65 },
//   { name: "Pending", value: 25 },
//   { name: "Overdue", value: 10 },
// ];

// const COLORS = ["#06b6d4", "#fbbf24", "#f87171"]; // cyan, amber, red

//   return (
//     <div className="flex h-screen">
//         <aside className="w-full md:w-[20%] bg-black p-6 gap-6 flex flex-col md:flex-col items-center md:items-start overflow-x-auto md:overflow-visible">
//             <div  className="justify-center items-center flex md:w-auto">

//             <img src={profile} alt="profile" className="w-12 h-12 md:w-16 md:h-16 rounded-full"/></div>

//             <p className="flex items-center gap-2 text-white text-sm md:text-base">
               
//                 <img src={dashboard} alt="dashbord" className="w-5" />
//                  dashbord

//             </p>


//             <p className="flex items-center gap-2 text-white text-sm md:text-base">
               
//                 <img src={chart} alt="chart" className="w-5" />
//                  charts

//             </p>

//             <p className="flex items-center gap-2 text-white text-sm md:text-base">
               
//                 <img src={components} alt="component" className="w-5" />
//                  components

//             </p>

//             <p className="flex justify-center items-center text-white">
               
//                 <img src={about} alt="about" className="w-5" />
//                  About

//             </p>
            

//         </aside>

//         {/* main content */}
//     <div className="min-h-screen w-full md:w-[80%] flex flex-col bg-gray-50">
//       <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4">
//       <h1 className="text-xl sm:text-3xl font-bold text-center sm:text-left">{message}</h1>

//       <button
//         onClick={handleLogout}
//         className="bg-gray-500 text-white px-4 py-2 rounded-md text-sm sm:text-base hover:bg-gray-600 transition"
//       >
//         Logout
//       </button>
//       </div>

//       {/* grid content */}
//   <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-8">
//     {/* card 1 */}
//     <div className="bg-blue-600 shadow-md p-4">
//       <h2 className="text-lg font-semibold text-white">Profile</h2>
//       <p className="text-sm text-gray-600 mt-2 text-white">
//         Manage your personal information and account settings.
//       </p>
//       <img src={pro} alt="" className="w-8 md:w-15 lg:15"/>
//     </div>

//     {/* card 2 */}
//     <div className="bg-green-600 shadow-md p-4">
//       <h2 className="text-lg font-semibold text-white">Messages</h2>
//       <p className="text-sm  mt-2 text-white">
//         View your recent messages and notifications.
//       </p>
//       <img src={messages} alt="" className="w-8 md:w-15 lg:15"/>
//     </div>

//     {/* card 3 */}
//     <div className="bg-red-300 shadow-md  p-4 ">
//       <h2 className="text-lg font-semibold text-white">Tasks</h2>
//       <p className="text-sm text-white mt-2">
//         Track your ongoing and completed tasks in this website.
//       </p>
//       <img src={task} alt="" className="w-8 md:w-15 lg:15"/>
//     </div>


//      {/* Pie Chart Card */}
//         <div className="bg-gray-200 shadow-lg p-4 col-span-1 sm:col-span-2 lg:col-span-1">
//           <h2 className="text-lg font-semibold text-cyan-800 mb-2">Tasks Overview</h2>
//           <div className="h-20 md:h-48">
//             <ResponsiveContainer>
//               <PieChart>
//                 <Pie
//                   data={data}
//                   cx="50%"
//                   cy="50%"
//                   innerRadius={40}
//                   outerRadius={70}
//                   paddingAngle={5}
//                   dataKey="value"
//                 >
//                   {/* {data.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))} */}
//                 </Pie>
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* logout button */}

        

        

   
//   </section>





//       {/*  */}
      
//     </div>
//     </div>
//   );
// }

// export default Dashboard;
