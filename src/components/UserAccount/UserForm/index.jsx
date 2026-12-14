import React, { Component } from 'react';
import styles from './UserForm.module.sass'

class UserForm extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         firstName: this.props.user.firstName,
         lastName: this.props.user.lastName
      }
    }

    handleInputChange = ({target: {value, name}}) => {
        this.setState({[name]: value});
    }

    handleCancel = () => {
        const {switchEditMode} = this.props;
        switchEditMode();
    }

    handleSubmit = (e) => {
        const {firstName, lastName} = this.state;
        const {setUser, switchEditMode} = this.props;

        e.preventDefault();

        setUser({firstName, lastName});
        switchEditMode();
    }

    render() {
        const {firstName, lastName} = this.state;

        return (
            <form onSubmit={this.handleSubmit} className={styles.userForm}>
                <label className={styles.userFormLabel}>
                    <span className={styles.userFormSpan}>Name</span>
                    <input
                        className={styles.userFormInput}
                        type="text"
                        name="firstName"
                        value={firstName}
                        onChange={this.handleInputChange}
                    />
                </label>
                <label className={styles.userFormLabel}>
                    <span className={styles.userFormSpan}>Surname</span>
                    <input
                        className={styles.userFormInput}
                        type="text"
                        name="lastName"
                        value={lastName}
                        onChange={this.handleInputChange}
                    />
                </label>
                <button type="button" onClick={this.handleCancel}>Cancel</button>
                <button type="submit">Save</button>
                
            </form>
        );
    }
}

export default UserForm;
