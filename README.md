# react-episode-12
Episode 11:  explore state management with React's Context API
- redux: is a third part library which we install in react app and use it for state management.
    - a predictable State Container for JS Apps.
- redux is not mandatory for react istead should use redux wisely when there is huge data management from component to component.

- react uses Redux-toolkit and react-redux
- redux-store:
    - is a big javascript object lot of data stored in it and kept it in a global cetral place . any component can read and write the data.
    - we can store big data in redux-store. becuase data is stored in the form of slices.
        - slice is nothing but peice of data like cart slice, user slice, etc...

    - when click on item add button, dispatches an action and which calles the reducer function which updates the slice of a redux store. to read data from slice of the store uses selector and subscribe to the store
     - dispatch
     - action
     - reducers
     - selector
     - subscribe
    - once add the item to cart cart count should get change.
        - to make a count change for cart use a selector to read the data from our store and this selector will modify our react component. this is actual mechanism to read the data

Redux-Toolkit
 - install @reduxjs/toolkit and react-redux
 - build our store
 - connect our store our app
 - Slice (cartSlice)
 - dispatch(action)
 - selector (subscribing to the store)