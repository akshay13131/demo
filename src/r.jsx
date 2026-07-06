// import React, { useState } from "react";

// export default function MyApp() {
//   const [username, setUserName] = useState("");
//   const [users, setUsers] = useState([]);

//   const addUser = (name) => {
//     const user = { name: name, id: Date.now().toString() };
//     setUserName("");
//     setUsers([...users, user]);
//   };

//   const updateUser = (id, name) => {
//     const updatedList = users.map((item) =>
//       item.id == id ? { name: name, id: item.id } : item,
//     );
//     setUsers(updatedList);
//   };

//   const [boardName, setBoardName] = useState("");

//   const [boards, setBoards] = useState([]);

//   const addBoard = (name) => {
//     const board = {
//       name: name,
//       id: Date.now().toString(),
//       member: [],
//       colums: [{ id: "backlog", title: "Backlog", tickets: [] }],
//     };
//     setBoardName("");
//     setBoards([...boards, board]);
//   };

//   const [ActiveBoard, setActiveBoard] = useState("");

//   const updateBoardName = (id, name) => {
//     setBoards(
//       boards.map((item) => (item.id == id ? { ...item, name: name } : item)),
//     );
//   };

//   const selectedBoard = boards.find((item) => item.id === ActiveBoard);

//   console.log("selectedBoard", selectedBoard);
//   return (
//     <>
//       <div>
//         <div> Users</div>
//         <input
//           type="text"
//           value={username}
//           onChange={(e) => {
//             setUserName(e.target.value);
//           }}
//         />
//         <button
//           disabled={!username.trim()}
//           onClick={() => {
//             addUser(username);
//           }}
//         >
//           Add user
//         </button>

//         {users.map((items, index) => {
//           return (
//             <div key={items.id}>
//               <input
//                 type="text"
//                 value={items.name}
//                 onChange={(e) => updateUser(items.id, e.target.value)}
//               ></input>
//             </div>
//           );
//         })}
//       </div>

//       <div>
//         <div> Board</div>
//         <input
//           type="text"
//           value={boardName}
//           onChange={(e) => {
//             setBoardName(e.target.value);
//           }}
//         />
//         <button
//         //   disabled={!boardName.trim()}
//           onClick={() => {
//             addBoard(boardName);
//           }}
//         >
//           Add board
//         </button>

//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: "10px",
//           }}
//         >
//           {boards.map((items, index) => {
//             return (
//               <button
//                 key={items.id}
//                 style={{
//                   backgroundColor:
//                     `${items.id}` === ActiveBoard ? "green" : "black",
//                 }}
//                 onClick={(e) => setActiveBoard(items.id)}
//               >
//                 {items.name}
//               </button>
//             );
//           })}
//         </div>

//         <div>
//           {ActiveBoard && (
//             <div>
//               {selectedBoard.name}

//               <div> Rename board</div>

//               <div>
//                 <input
//                   type="text"
//                   onChange={(e) => {
//                     updateBoardName(ActiveBoard, e.target.value);
//                   }}
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

import React from "react";
import List from "./ques/List";
import Search from "./ques/Search";
import Form from "./ques/Form";
import ThemeBox from "./ques/Themebox";
import { ThemeProvider } from "./ques/ThemeContext";
import QuesOptimse from "./ques/QuesOptimse";

import MultiStepForm from "./ques/MultiStepForm";

export default function MyApp() {
  return (
    <ThemeProvider>
      <div>
        {/* <Search /> */}
        <MultiStepForm />
        {/* <Form /> */}
        {/* <QuesOptimse/> */}
        {/* <List /> */}
        <ThemeBox />
      </div>
    </ThemeProvider>
  );
}
