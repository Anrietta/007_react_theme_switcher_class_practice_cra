import React from 'react';
import ThemeSwitcher from '../ThemeSwitcher';
import Greeting from './Greeting'
import styles from './Header.module.sass'

function Header() {
    return (
        <header className={styles.headerContainer}>
            <h1>Header</h1>
            <ThemeSwitcher/>
            <Greeting/>
        </header>
    )
}

export default Header;