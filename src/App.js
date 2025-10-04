import React from "react";
import { ApiItem } from "./components/ApiItem";
import { Api } from "./styles/Api";

class App extends React.Component {
  state = {
    apiData: [],
    page: 1,
  };

  getInfoFromApi = async () => {
    try {
      const response = await fetch(
        `https://hn.algolia.com/api/v1/search?query=react&page=${this.state.page}`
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

  async componentDidUpdate(prevProps, prevState) {
    if (prevState.page !== this.state.page) {
      console.log("search request changed!");
      const data = await this.getInfoFromApi();
      let newApiData = [...this.state.apiData];
      data.hits.map((e) => {
        newApiData.push(e);
      });
      this.setState({ apiData: data && data.hits ? newApiData : [] });
    }
  }

  loadMore = () => {
    this.setState((prevState) => ({
      page: (prevState.page += 1),
    }));
    console.log(this.state.page);
  };

  render() {
    return (
      <Api>
        <ApiItem api={this.state.apiData} loadMore={this.loadMore} />
      </Api>
    );
  }
}

export default App;
