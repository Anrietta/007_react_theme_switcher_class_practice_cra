import React, { Component } from 'react';
import { UserContext } from '../../contexts';
import styles from './UserAccount.module.sass';
import UserInfo from './UserInfo/index';
import UserForm from './UserForm/index';

class UserAccount extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         isEdit: false
      }
    }

    switchEditMode = () => {
        const {isEdit} = this.state;
        this.setState({isEdit: !isEdit});
    }

    render() {
        const {isEdit} = this.state;

        return (
            <UserContext.Consumer>
                {({user, setUser}) => {
                    const {firstName, lastName, imgSrc, ballance} = user;

                    const outputHandler = () => setUser({ballance: '0$'});

                    return (
                        <div className={styles.userAccountWrapper}>
                            <section className={styles.userAccountContainer}>
                                <div>
                                    <img
                                        src={imgSrc}
                                        alt={`${firstName} ${lastName}`}
                                        className={styles.userProfilePhoto}
                                    />
                                </div>
                                {isEdit ? (
                                    <UserForm
                                        user={user}
                                        setUser={setUser}
                                        switchEditMode={this.switchEditMode}
                                    />
                                ) : (
                                    <UserInfo
                                        firstName = {firstName}
                                        lastName = {lastName}
                                        ballance={ballance}
                                        outputHandler={outputHandler}
                                        switchEditMode={this.switchEditMode}
                                    />
                                )}
                            </section>
                        </div>
                    )
                }}
            </UserContext.Consumer>
        );
    }
}

export default UserAccount;
