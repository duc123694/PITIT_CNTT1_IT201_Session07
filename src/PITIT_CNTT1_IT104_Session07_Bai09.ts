class Comment {
    public id: number;
    public userId: number;
    public content: string;
    public replies: Comment[];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    public addReply(reply: Comment): void {
        this.replies.push(reply);
    }
}
class Post {
    public id: number;
    public likes: number[];     
    public comments: Comment[];
    public userId: number;
    public content: string;

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }

    public addLike(userId: number): void {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    }

    public addComment(comment: Comment): void {
        this.comments.push(comment);
    }
}

class User {
    public id: number;
    public posts: Post[];
    public followers: User[];

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    public createPost(content: string): Post {
        const newPost = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(newPost);
        return newPost;
    }

    public comment(post: Post, commentContent: string): void {
        const newComment = new Comment(post.comments.length + 1, this.id, commentContent);
        post.addComment(newComment);
    }

    public follow(user: User): void {
        if (!this.followers.includes(user) && user.id !== this.id) {
            this.followers.push(user);
        }
    }

    public likePost(post: Post): void {
        post.addLike(this.id);
    }

    public viewFeed(): void {
        console.log(` Bảng tin của User ${this.id}:`);
        this.followers.forEach(user => {
            user.posts.forEach(post => {
                console.log(`User ${user.id} đăng: "${post.content}" ${post.likes.length} likes`);
            });
        });
    }
}

const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);

const post1 = user1.createPost("Hello world!");
const post2 = user1.createPost("GOOD BYE!");

user2.follow(user1);

user2.likePost(post1);
user2.comment(post1, "nice!");

user3.follow(user1);
user3.follow(user2);

user3.viewFeed();

console.log("\n Chi tiết bài đăng của User 1:");
user1.posts.forEach(p => {
    console.log(`Post ${p.id}: ${p.content} ${p.likes.length} likes`);
    p.comments.forEach(c => {
        console.log(`  Bình luận ${c.id} từ User ${c.userId}: ${c.content}`);
    });
});
