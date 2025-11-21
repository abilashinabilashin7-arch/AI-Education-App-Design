import { useState } from 'react';
import { Mail, Phone, Chrome, Brain } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

interface LoginSignupProps {
  onLogin: () => void;
}

export function LoginSignup({ onLogin }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-4 mb-4">
            <Brain className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">LearnCopilot</h1>
          <p className="text-gray-600">Your Personal Learning Copilot</p>
        </div>

        {/* Login/Signup Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg transition-all ${
                isLogin 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg transition-all ${
                !isLogin 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Email</label>
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                required
              />
            </div>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot Password?
                </button>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 rounded-xl"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </Button>
          </form>

          <div className="my-6">
            <Separator className="my-4" />
            <p className="text-center text-sm text-gray-500">Or continue with</p>
          </div>

          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              onClick={onLogin}
              className="w-full py-6 rounded-xl border-gray-300 hover:bg-gray-50"
            >
              <Chrome className="w-5 h-5 mr-2" />
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onLogin}
              className="w-full py-6 rounded-xl border-gray-300 hover:bg-gray-50"
            >
              <Phone className="w-5 h-5 mr-2" />
              Continue with Mobile OTP
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onLogin}
              className="w-full py-6 rounded-xl border-gray-300 hover:bg-gray-50"
            >
              <Mail className="w-5 h-5 mr-2" />
              Continue with Email
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
