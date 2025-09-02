import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { mockBlogPosts } from '../mockData';
import { toast } from 'sonner';
import { 
  Calendar, 
  User, 
  MessageCircle, 
  ArrowLeft, 
  Share2, 
  Facebook,
  Twitter,
  Linkedin,
  Send,
  Clock
} from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();
  const post = mockBlogPosts.find(p => p.id === parseInt(id));
  const [newComment, setNewComment] = useState({ author: '', content: '' });
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Article Not Found</h2>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.author.trim() || !newComment.content.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmittingComment(true);
    
    try {
      // Mock comment submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Comment submitted successfully!');
      setNewComment({ author: '', content: '' });
    } catch (error) {
      toast.error('Failed to submit comment. Please try again.');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const relatedPosts = mockBlogPosts
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button asChild variant="ghost" className="mb-0">
            <Link to="/blog" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <div className="mb-4">
            <Badge className="bg-primary text-white">{post.category}</Badge>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>5 min read</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>{post.comments.length} comments</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-sm">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium">
            {post.excerpt}
          </p>
          
          <div className="text-gray-700 leading-relaxed space-y-6">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Share Buttons */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-primary mb-4">Share this article</h3>
          <div className="flex space-x-4">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Facebook className="h-4 w-4 mr-2" />
              Facebook
            </Button>
            <Button size="sm" className="bg-blue-400 hover:bg-blue-500 text-white">
              <Twitter className="h-4 w-4 mr-2" />
              Twitter
            </Button>
            <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white">
              <Linkedin className="h-4 w-4 mr-2" />
              LinkedIn
            </Button>
            <Button size="sm" variant="outline">
              <Share2 className="h-4 w-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </div>

        <Separator className="mb-12" />

        {/* Comments Section */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-primary mb-8">
            Comments ({post.comments.length})
          </h3>

          {/* Existing Comments */}
          <div className="space-y-6 mb-8">
            {post.comments.length === 0 ? (
              <p className="text-gray-600 italic">No comments yet. Be the first to share your thoughts!</p>
            ) : (
              post.comments.map((comment) => (
                <Card key={comment.id} className="border-l-4 border-l-primary">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-semibold text-sm">
                          {comment.author.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-primary">{comment.author}</CardTitle>
                          <CardDescription className="text-sm">
                            {formatDate(comment.date)}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{comment.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Comment Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary">Leave a Comment</CardTitle>
              <CardDescription>
                Share your thoughts and join the conversation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCommentSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="author">Your Name *</Label>
                  <Input
                    id="author"
                    value={newComment.author}
                    onChange={(e) => setNewComment(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="content">Comment *</Label>
                  <Textarea
                    id="content"
                    value={newComment.content}
                    onChange={(e) => setNewComment(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Share your thoughts..."
                    rows={4}
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmittingComment}
                  className="btn-primary"
                >
                  {isSubmittingComment ? (
                    <>
                      <div className="loading-spinner mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Post Comment
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section>
            <h3 className="text-2xl font-bold text-primary mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="card-hover">
                  <div className="relative h-32">
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  </div>
                  <CardHeader className="pb-2">
                    <Badge className="w-fit mb-2">{relatedPost.category}</Badge>
                    <CardTitle className="text-lg leading-tight line-clamp-2">
                      {relatedPost.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-2 mb-4">
                      {relatedPost.excerpt}
                    </CardDescription>
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/blog/${relatedPost.id}`}>
                        Read More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};

export default BlogPost;