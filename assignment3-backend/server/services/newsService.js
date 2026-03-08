import axios from 'axios';
import dotenv from 'dotenv';
import Article from '../models/Article.js';

dotenv.config();
const newsApiBaseUrl = 'https://newsapi.org/v2';

// Enhanced duplicate check function with logging
const isDuplicateArticle = async (article) => {
    try {
        console.log('Checking for duplicate article:', article.title);
        const existingArticle = await Article.findOne({ url: article.url });
        console.log('Existing article found:', !!existingArticle);
        return !!existingArticle;
    } catch (error) {
        console.error('Error checking for duplicate article:', error);
        return false;
    }
};

const newsService = {
    getTopHeadlines: async () => {
        try {
            const response = await axios.get(`${newsApiBaseUrl}/top-headlines`, {
                params: {
                    country: 'us',
                    pageSize: 10,
                    apiKey: process.env.NEWS_API_KEY
                }
            });
            const articles = response.data.articles.map(article => ({
                title: article.title,
                description: article.description,
                content: article.content,
                author: article.author,
                url: article.url,
                publishedAt: article.publishedAt,
                source: article.source
            }));
            return articles;
        } catch (error) {
            console.error('Error fetching news:', error);
            throw error;
        }
    },

    saveArticlesToDB: async (articles) => {
        try {
            const articlesToSave = [];
            console.log('Total articles to process:', articles.length);
            
            for (const article of articles) {
                const transformedArticle = {
                    title: article.title,
                    description: article.description,
                    content: article.content,
                    author: article.author,
                    source: article.source,
                    url: article.url,
                    publishedAt: article.publishedAt
                };
                
                const isDuplicate = await isDuplicateArticle(transformedArticle);
                console.log(`Article "${article.title}" is duplicate:`, isDuplicate);
                
                if (!isDuplicate) {
                    articlesToSave.push(transformedArticle);
                }
            }
            
            console.log('Articles to save:', articlesToSave.length);
            
            if (articlesToSave.length > 0) {
                const savedArticles = await Article.insertMany(articlesToSave, { ordered: false });
                console.log(`Saved ${savedArticles.length} new articles`);
                return savedArticles;
            }
            return [];
        } catch (error) {
            console.error('Error saving articles:', error);
            throw error;
        }
    }
};

export default newsService;