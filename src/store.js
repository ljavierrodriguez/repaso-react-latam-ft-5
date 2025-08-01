export const initialValue = {
    users: [{ id: 1, name: 'John Doe' }],
    todos: []
}

export const storeReducer = (state, action) => {
    switch (action.type) {
        case 'LOAD_TODO':
            return { ...state, todos: [...state.todos, ...action.payload] }
        case 'ADD_TODO':
            return { ...state, todos: [...state.todos, action.payload] }
        case 'ADD_USER':
            return { ...state }
        default:
            break;
    }
}