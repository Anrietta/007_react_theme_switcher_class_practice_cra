import React from 'react';
import {UserContext} from '../../../contexts/';

function Greeting() {
    return (
        <UserContext.Consumer>
            {({user}) => <div>Hello, {user.firstName}</div>}
        </UserContext.Consumer>
    )
}

export default Greeting;