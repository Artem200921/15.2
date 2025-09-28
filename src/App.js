import React from "react";
import { ApiItem } from "./components/ApiItem";
import { Api } from "./styles/Api";

class App extends React.Component {
  state = {
    apiData: [],
  };

  getInfoFromApi = async () => {
    try {
      const response = await fetch(
        "https://hn.algolia.com/api/v1/search?query=react"
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  async componentDidMount() {
    const data = await this.getInfoFromApi();
    this.setState({ apiData: data && data.hits ? data.hits : [] });
  }

  render() {
    return (
      <Api>
        <ApiItem api={this.state.apiData} />
      </Api>
    );
  }
}

export default App;
