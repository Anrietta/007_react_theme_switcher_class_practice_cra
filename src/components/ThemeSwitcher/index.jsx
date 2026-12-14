import React from 'react';
import {FaSun, FaMoon} from 'react-icons/fa';
import CONSTANTS from '../../constants';
import {ThemeContext} from '../../contexts';
import styles from './ThemeSwitcher.module.sass'

const {LIGHT} = CONSTANTS.THEMES;

function ThemeSwitcher() {
    return (
        <ThemeContext.Consumer>
            {({theme, switchTheme}) => (
                <div className={styles.themeButtonContainer}>
                    <label className={styles.themeButton}>
                        <FaMoon/>
                        <input 
                            type="checkbox"
                            checked={theme===LIGHT}
                            onChange={switchTheme}
                        />
                        <div className={styles.ball}></div>
                        <FaSun/>
                    </label>
                </div>
    )}
        </ThemeContext.Consumer>
    )
}

export default ThemeSwitcher;