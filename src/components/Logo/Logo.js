import React, { Component } from "react";
import styles from "./Logo.module.css";
import burgerLogo from "../../assets/images/burger-logo.png";

class Logo extends Component {
  render() {
    return (
      /* <div className={styles.Logo} style= {{height: this.props.height}}> */
      <div className={styles.Logo} >
        <img src={burgerLogo} alt="MyBurger" />
      </div>
    );
  }
}
export default Logo;
