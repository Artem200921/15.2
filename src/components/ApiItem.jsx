import React from "react";
import { ApiList } from "../styles/ApiItem";

export class ApiItem extends React.Component {
  render() {
    const { api } = this.props;
    return (
      <ApiList>
        {api.map((item) => (
          <li key={item.objectID}>
            <h3>{item.title}</h3>
            <p>Author: {item.author}</p>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.title}
            </a>
          </li>
        ))}
      </ApiList>
    );
  }
}
