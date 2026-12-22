import React, { Component } from 'react';
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';


export class News extends Component {
    static defaultProps = {
        country : "in",
        pageSize : 4,
        category : "general"
    }

    static propTypes = {
        country: PropTypes.string,
        pageSize: PropTypes.number,
        category: PropTypes.string
    }
    constructor(props){
        super(props);
        this.state = {
            articles:[],
            loading: true,
            page: 1,
            totalResults: 0
        }
        document.title = `${this.capitalizeFirstLetter(this.props.category)}- NewsMonkey`;
    }

    capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    async updateNews(page){
        this.props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${this.props.pageSize}`;
        let response = await fetch(url);
        this.props.setProgress(30);
        let parsedData = await response.json();
        this.props.setProgress(70);
        (!parsedData ==null ? this.setState({loading:true}) : this.setState({loading:false}));
        this.setState({ 
            articles: parsedData.articles || [], 
            totalResults:parsedData.totalResults || 0,
            page: page 
        });
        this.props.setProgress(100);
    }

    async componentDidMount() {
        // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=090ed4d42ef9486b9d1827ba3cada7f0&page=1&pageSize=${this.props.pageSize}`;
        // this.setState({loading:true});
        // let response = await fetch(url);
        // let parsedData = await response.json();
        // this.setState({ articles: parsedData.articles, 
        //     totalResults:parsedData.totalResults,
        //     loading:false 
        // });
        this.updateNews(1);
    }

    // handelPrevClick = async () => {
    //     // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=090ed4d42ef9486b9d1827ba3cada7f0&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
    //     // this.setState({loading:true});
    //     // let response = await fetch(url);
    //     // let parsedData = await response.json();
    //     // this.setState({
    //     //     page:this.state.page - 1,
    //     //     articles: parsedData.articles,
    //     //     loading:false
    //     // })
    //     // this.setState({page:this.state.page - 1});
    //     this.updateNews(this.state.page - 1);
    // }

    // handelNextClick = async() => {
    //     // if (!(this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize))) {
    //     //     let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=090ed4d42ef9486b9d1827ba3cada7f0&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    //     //     this.setState({loading:true});
    //     //     let response = await fetch(url);
    //     //     let parsedData = await response.json();
    //     //     this.setState({
    //     //         page:this.state.page + 1,
    //     //         articles: parsedData.articles,
    //     //         loading:false
    //     //     });
    //     // }
    //     // this.setState({page:this.state.page + 1});
    //     this.updateNews(this.state.page + 1);
    // }

    fetchMoreData = async() => {
        const nextPage = this.state.page + 1;
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
        let response = await fetch(url);
        let parsedData = await response.json();
        (!parsedData == null ? this.setState({loading:true}) : this.setState({loading:false}));
        this.setState({ 
            articles: this.state.articles.concat(parsedData.articles || []), 
            totalResults:parsedData.totalResults || 0 ,
            page:nextPage
        });
      };

  render() {
    return (
    <>
        <h1 className='text-center' style={{margin:'35px', marginTop:'90px'}}>NewsMonkey - Top {this.capitalizeFirstLetter(this.props.category)} HeadLines</h1>
        {this.state.loading && <Spinner/>}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<h4>{<Spinner/>}</h4>}
        >
            <div className="container">
                <div className="row">
                    {/* {!this.state.loading && this.state.articles.map(element => { */}
                    {this.state.articles.map(element => {
                        return <div className="col-md-4" key={element.url}>
                            <NewsItem title={element.title} description={element.description} imgUrl={element.urlToImage ? element.urlToImage : "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg"} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
                        </div>
                    })}
                </div>
            </div>

        </InfiniteScroll>

        {/* <div className="container d-flex justify-content-between my-3">
            <button type='button' disabled={this.state.page<= 1} className="btn btn-dark" onClick={this.handelPrevClick}>&larr; Previous</button>
            <button type='button' disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} className="btn btn-dark" onClick={this.handelNextClick}>Next &rarr;</button>
        </div> */}
    </>

    );
  }
}

export default News