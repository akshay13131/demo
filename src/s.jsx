import React, {useState} from 'react'

export default function Appss() {

  const [users, setUsers] = useState([])
  const [userName, setUserName] = useState('')

  const addUser = () => {
    if (!userName.trim()) return
    setUsers([...users, {id: Date.now().toString(), name: userName}])
    setUserName('')
  }

  const updateUser = (id, name) => {
    setUsers(users.map((u) => (u.id === id ? {...u, name} : u)))
  }

  const [boards, setBoards] = useState([])
  const [boardName, setBoardName] = useState('')
  const [activeBoardId, setActiveBoardId] = useState(null)

  const addBoard = () => {
    if (!boardName.trim()) return

    setBoards([
      ...boards,
      {
        id: Date.now().toString(),
        name: boardName,
        members: [],
        columns: [{id: 'backlog', title: 'Backlog', tickets: []}],
      },
    ])

    setBoardName('')
  }

  const updateBoard = (id, name) => {
    setBoards(boards.map((b) => (b.id === id ? {...b, name} : b)))
  }

  const activeBoard = boards.find((b) => b.id === activeBoardId)


  const addMember = (userId) => {
    setBoards(
      boards.map((b) =>
        b.id === activeBoardId && !b.members.includes(userId)
          ? {...b, members: [...b.members, userId]}
          : b,
      ),
    )
  }

  const removeMember = (userId) => {
    setBoards(
      boards.map((b) =>
        b.id === activeBoardId
          ? {...b, members: b.members.filter((id) => id !== userId)}
          : b,
      ),
    )
  }


  const [columnTitle, setColumnTitle] = useState('')

  const addColumn = () => {
    if (!columnTitle.trim()) return

    setBoards(
      boards.map((b) =>
        b.id === activeBoardId
          ? {
              ...b,
              columns: [
                ...b.columns,
                {
                  id: Date.now().toString(),
                  title: columnTitle,
                  tickets: [],
                },
              ],
            }
          : b,
      ),
    )

    setColumnTitle('')
  }

  const deleteColumn = (columnId) => {
    setBoards(
      boards.map((b) =>
        b.id === activeBoardId
          ? {
              ...b,
              columns: b.columns.filter((c) => c.id !== columnId),
            }
          : b,
      ),
    )
  }

  const [ticketInputs, setTicketInputs] = useState({})

  const setTicketInput = (colId, value) => {
    setTicketInputs((prev) => ({...prev, [colId]: value}))
  }

  const addTicket = (columnId) => {
    const title = ticketInputs[columnId]
    if (!title?.trim()) return

    setBoards(
      boards.map((b) =>
        b.id === activeBoardId
          ? {
              ...b,
              columns: b.columns.map((c) =>
                c.id === columnId
                  ? {
                      ...c,
                      tickets: [
                        ...c.tickets,
                        {
                          id: Date.now().toString(),
                          title,
                          assigneeId: null,
                        },
                      ],
                    }
                  : c,
              ),
            }
          : b,
      ),
    )

    setTicketInputs((prev) => ({...prev, [columnId]: ''}))
  }

  const assignUser = (ticketId, userId) => {
    setBoards(
      boards.map((b) =>
        b.id === activeBoardId
          ? {
              ...b,
              columns: b.columns.map((c) => ({
                ...c,
                tickets: c.tickets.map((t) =>
                  t.id === ticketId ? {...t, assigneeId: userId} : t,
                ),
              })),
            }
          : b,
      ),
    )
  }

  const moveTicket = (ticketId, fromCol, toCol) => {
    setBoards(
      boards.map((b) => {
        if (b.id !== activeBoardId) return b

        let moved = null

        const updatedCols = b.columns.map((c) => {
          if (c.id === fromCol) {
            moved = c.tickets.find((t) => t.id === ticketId)
            return {
              ...c,
              tickets: c.tickets.filter((t) => t.id !== ticketId),
            }
          }
          return c
        })

        return {
          ...b,
          columns: updatedCols.map((c) =>
            c.id === toCol && moved
              ? {...c, tickets: [...c.tickets, moved]}
              : c,
          ),
        }
      }),
    )
  }

  const getUser = (id) => users.find((u) => u.id === id)?.name || 'Unassigned'

  return (
    <div style={{padding: 20, fontFamily: 'Arial'}}>
      <h2>📌 Jira / Trello Project Management (Final)</h2>

      {/* USERS */}
      <h3>Users (add / modify)</h3>
      <input value={userName} onChange={(e) => setUserName(e.target.value)} />
      <button onClick={addUser}>Add User</button>

      {users.map((u) => (
        <div key={u.id}>
          <input
            value={u.name}
            onChange={(e) => updateUser(u.id, e.target.value)}
          />
        </div>
      ))}

      {/* BOARDS */}
      <h3>Boards (create / modify)</h3>
      <input value={boardName} onChange={(e) => setBoardName(e.target.value)} />
      <button onClick={addBoard}>Add Board</button>

      <div>
        {boards.map((b) => (
          <button
            key={b.id}
            onClick={() => setActiveBoardId(b.id)}
            style={{
              margin: 5,
              background: b.id === activeBoardId ? 'black' : '#eee',
              color: b.id === activeBoardId ? 'white' : 'black',
            }}
          >
            {b.name}
          </button>
        ))}
      </div>

      {/* BOARD DETAIL */}
      {activeBoard && (
        <div>
          <h2>📂 {activeBoard.name}</h2>

          {/* rename board */}
          <input
            placeholder="Rename board"
            onChange={(e) => updateBoard(activeBoard.id, e.target.value)}
          />

          {/* MEMBERS */}
          <h4>Board Members (add/remove + list)</h4>

          {users.map((u) => (
            <div key={u.id}>
              {u.name}
              <button onClick={() => addMember(u.id)}>Add</button>
              <button onClick={() => removeMember(u.id)}>Remove</button>
            </div>
          ))}

          <p>
            Members: {activeBoard.members.map((id) => getUser(id)).join(', ')}
          </p>

          {/* COLUMNS */}
          <h4>Columns (add/remove + list)</h4>
          <input
            value={columnTitle}
            onChange={(e) => setColumnTitle(e.target.value)}
          />
          <button onClick={addColumn}>Add Column</button>

          <div style={{display: 'flex', gap: 10}}>
            {activeBoard.columns.map((col) => (
              <div
                key={col.id}
                style={{width: 250, background: '#f4f4f4', padding: 10}}
              >
                <h4>
                  {col.title}
                  {col.id !== 'backlog' && (
                    <button onClick={() => deleteColumn(col.id)}>X</button>
                  )}
                </h4>

                {/* ticket input per column (FIXED) */}
                <input
                  placeholder="Ticket title"
                  value={ticketInputs[col.id] || ''}
                  onChange={(e) => setTicketInput(col.id, e.target.value)}
                />
                <button onClick={() => addTicket(col.id)}>Add</button>

                {/* tickets */}
                {col.tickets.map((t) => (
                  <div
                    key={t.id}
                    style={{background: 'white', margin: 5, padding: 5}}
                  >
                    <b>{t.title}</b>
                    <div>{getUser(t.assigneeId)}</div>

                    <select onChange={(e) => assignUser(t.id, e.target.value)}>
                      <option>Assign</option>
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>

                    {/* move ticket */}
                    {activeBoard.columns
                      .filter((c) => c.id !== col.id)
                      .map((c) => (
                        <button
                          key={c.id}
                          onClick={() => moveTicket(t.id, col.id, c.id)}
                        >
                          → {c.title}
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
