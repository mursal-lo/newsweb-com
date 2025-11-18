import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
    render() {
        return (
            <div className="container my-3">
                <h2>Newsmonkey-topheadlins</h2>
                <div className="row">
                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://imageio.forbes.com/specials-images/imageserve/5ff76b9b66ab78e35db03812/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds" />
                    </div>

                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://imageio.forbes.com/specials-images/imageserve/652281c5904439112e9cb52c/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds" />
                    </div>

                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://npr.brightspotcdn.com/dims3/default/strip/false/crop/5679x3194+0+0/resize/1400/quality/100/format/jpeg/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F11%2F41%2F7b78c1d6442f9712425d45492519%2Fgettyimages-2236950561.jpg" />
                    </div>

                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://datageeek.com/wp-content/uploads/2025/09/gold_btc.png?w=1024" />
                    </div>

                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://imageio.forbes.com/specials-images/imageserve/68650c9216eb90a8fe28eb6c/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds" />
                    </div>

                    <div className="col-md-4">
                        <NewsItem title="myTitle" description="mydosc" imageUrl="https://datageeek.com/wp-content/uploads/2025/09/gold_btc.png?w=1024" />
                    </div>

                </div>
            </div>

        )
    }
}

export default News