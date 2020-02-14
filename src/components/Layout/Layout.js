import React, { Component } from "react";
import Auxiliary from "../../hoc/Auxiliary";
import styles from "./Layout.module.css";
import Toolbar from "../Navigation/Toolbar/Toolbar";
import SideDrawer from "../Navigation/SideDrawer/SideDrawer";

class Layout extends Component {

  state = {
    showSideDrawer: true
  }

  sideDrawerCosedHandler = () => {
    this.setState({showSideDrawer: false});
  };

  //This is clean way used state depends on old state
  sideDrawerToggleHandler = () => {
    this.setState((prevState) => {
      return {showSideDrawer : !prevState.showSideDrawer}
    });
  };

  render() {
    return (
      <Auxiliary>
        <Toolbar drawerToggleClicked={this.sideDrawerToggleHandler}/>
        <SideDrawer open={this.state.showSideDrawer} closed={this.sideDrawerCosedHandler} />
        <main className={styles.Content}>
          {this.props.children}
        </main>
      </Auxiliary>
    );
  };
}

export default Layout;
