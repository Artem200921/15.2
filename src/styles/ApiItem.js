import styled from "styled-components";

export const ApiList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  width: 600px;
  padding: 20px;
  justify-content: center;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  li {
    padding: 10px;
    width: 250px;
    background-color: #f9f9f9;
    list-style: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
`;
