import {Component} from 'react';
import classNames from 'classnames';
import styles from './App.module.sass';
import Header from './components/Header';
import Footer from './components/Footer'
import CONSTANTS from './constants'
import { ThemeContext, UserContext } from './contexts';
import UserAccount from './components/UserAccount';


const {LIGHT, DARK} = CONSTANTS.THEMES;

class App extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       user: {
        firstName: "Test",
        lastName: "Testovich",
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq0lbOE2nXdbVZwodlwXALS8X_TgRV0kTbLqmMRC6KWIAW0eiSL0fafpo&s=10",
        ballance: "100$"
       },
       theme: LIGHT
    };
  }

  // оновити дані юзера
  setUser = (newUser) => {
    const {user} = this.state;
    this.setState({user: {...user, ...newUser}});
  }

  // змінити тему
  switchTheme = () => {
    const {theme} = this.state;
    this.setState({
      theme: theme === LIGHT ? DARK : LIGHT
    });
  }

  render() {

    const {user, theme} = this.state;
    const themeClassName = classNames(styles.pageContainer, {
      [styles.lightTheme]: theme === LIGHT,
      [styles.darkTheme]: theme === DARK,
    });

    return (
      <div className={themeClassName}>
        {/*Скорочений запис theme:theme = theme 
        обєкт value = даним що ми кладем в контекст*/}

        <ThemeContext.Provider value={{theme, switchTheme: this.switchTheme}}>
          <UserContext.Provider value={{user, setUser: this.setUser}}>
            <Header/>
            <UserAccount/>
            <Footer/>
          </UserContext.Provider>
        </ThemeContext.Provider>
        
      </div>
    );
  }
}

export default App;

