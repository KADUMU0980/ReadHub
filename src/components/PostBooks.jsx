import { useEffect,useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
const PostBooks = () =>{
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState(0);
    const [language, setLanguage] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const navigate = useNavigate();

      const postData = async (e) =>{
        e.preventDefault();

        const bookData = {
            title,
            description,
            price,
            language,
            imageUrl
        };

        const options = {
                method : "POST",
                headers: {
                    'Content-Type':'application/json',
                    'Authorization':`Bearer ${Cookies.get('jwt_token')}`
                },
                body : JSON.stringify(bookData)
            };
            const requestData = await fetch('http://localhost:3005/api/book/books', options);
            const data = await requestData.json();
            console.log(data);
            setTitle("");
            setDescription("");
            setPrice(0);
            setLanguage("");
            setImageUrl("");
            navigate("/")
           
        }
    

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-700 to-white p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-600/50 p-8">
          <h1 className="text-3xl font-bold text-white text-center mb-8 tracking-wide">
            Post a Book
          </h1>
          
          <div className="space-y-6">
            <div>
              <label className="block text-gray-200 text-sm font-medium mb-2">
                Book Title *
              </label>
              <input
                type="text"
                placeholder="Book Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gray-500 transition-all duration-300 hover:border-gray-400 shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-200 text-sm font-medium mb-2">
                Book Description *
              </label>
              <textarea
                placeholder="Book Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gray-500 transition-all duration-300 hover:border-gray-400 resize-none shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-200 text-sm font-medium mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                placeholder="Price ($)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                min="0"
                step="0.01"
                className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gray-500 transition-all duration-300 hover:border-gray-400 shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-200 text-sm font-medium mb-2">
                Language *
              </label>
              <input
                type="text"
                placeholder="Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gray-500 transition-all duration-300 hover:border-gray-400 shadow-sm"
                required
              />
            </div>

        <div>
            <label htmlFor="imageUrl" className="block text-gray-200 text-sm font-medium mb-2">
                Book Cover Image URL *
            </label>
            <input type="text" id="imageUrl" placeholder="Image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-gray-500 transition-all duration-300 hover:border-gray-400 shadow-sm" required />
        </div>
    
            <button
              type="button"
              onClick={postData}
              className="w-full bg-gradient-to-r from-gray-200 to-white hover:from-gray-100 hover:to-gray-50 text-gray-800 font-semibold py-3 px-6 rounded-xl transform transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-400 active:scale-95 border-2 border-gray-300"
            >
              Post Book
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gray-700/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-lg animate-pulse delay-500"></div>
      </div>
    </div>

    )

}

export default PostBooks;