import React, { Component } from 'react'

export class NewsItem extends Component {
  render() {
    let {Title, description, imageUrl}=this.props
    return (
      <div>
        this is NewsItem
        <div className="card" style={{width:"18rem;"}}>
            <img src={imageUrl} className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-body"></h5>
                <p className="card-text">{description}</p>
                <a href="/" className="btn btn-primary">go somewhere</a>
            </div>
        </div>
        
        </div>
    );
  };
};

export default NewsItem