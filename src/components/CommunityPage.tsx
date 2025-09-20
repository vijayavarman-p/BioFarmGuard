import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import BottomNavigation from './BottomNavigation';
import { 
  ArrowLeft, 
  Users, 
  MessageCircle, 
  ThumbsUp, 
  Share, 
  Plus,
  Search,
  Filter,
  TrendingUp,
  Award,
  BookOpen,
  HelpCircle,
  Heart,
  Eye,
  Reply
} from 'lucide-react';

type Language = 'en' | 'es' | 'fr' | 'pt';

interface CommunityPageProps {
  onNavigate: (page: string) => void;
  language: Language;
}

const translations = {
  en: {
    community: "Community & Networking",
    allPosts: "All Posts",
    pigFarming: "Pig Farming",
    poultryFarming: "Poultry Farming",
    veterinary: "Veterinary",
    search: "Search discussions...",
    filter: "Filter",
    newPost: "New Post",
    askQuestion: "Ask a Question",
    shareExperience: "Share Experience",
    bestPractices: "Best Practices",
    replies: "replies",
    likes: "likes",
    views: "views",
    reply: "Reply",
    like: "Like",
    share: "Share",
    popularTopics: "Popular Topics",
    recentActivity: "Recent Activity",
    topContributors: "Top Contributors",
    trending: "Trending"
  },
  es: {
    community: "Comunidad y Redes",
    allPosts: "Todas las Publicaciones",
    pigFarming: "Cría de Cerdos",
    poultryFarming: "Cría de Aves",
    veterinary: "Veterinaria",
    search: "Buscar discusiones...",
    filter: "Filtrar",
    newPost: "Nueva Publicación",
    askQuestion: "Hacer una Pregunta",
    shareExperience: "Compartir Experiencia",
    bestPractices: "Mejores Prácticas",
    replies: "respuestas",
    likes: "me gusta",
    views: "vistas",
    reply: "Responder",
    like: "Me Gusta",
    share: "Compartir",
    popularTopics: "Temas Populares",
    recentActivity: "Actividad Reciente",
    topContributors: "Principales Colaboradores",
    trending: "Tendencia"
  },
  fr: {
    community: "Communauté et Réseautage",
    allPosts: "Toutes les Publications",
    pigFarming: "Élevage de Porcs",
    poultryFarming: "Élevage de Volailles",
    veterinary: "Vétérinaire",
    search: "Rechercher des discussions...",
    filter: "Filtrer",
    newPost: "Nouveau Post",
    askQuestion: "Poser une Question",
    shareExperience: "Partager l'Expérience",
    bestPractices: "Meilleures Pratiques",
    replies: "réponses",
    likes: "j'aime",
    views: "vues",
    reply: "Répondre",
    like: "J'aime",
    share: "Partager",
    popularTopics: "Sujets Populaires",
    recentActivity: "Activité Récente",
    topContributors: "Principaux Contributeurs",
    trending: "Tendance"
  },
  pt: {
    community: "Comunidade e Redes",
    allPosts: "Todas as Postagens",
    pigFarming: "Criação de Suínos",
    poultryFarming: "Criação de Aves",
    veterinary: "Veterinária",
    search: "Pesquisar discussões...",
    filter: "Filtrar",
    newPost: "Nova Postagem",
    askQuestion: "Fazer uma Pergunta",
    shareExperience: "Compartilhar Experiência",
    bestPractices: "Melhores Práticas",
    replies: "respostas",
    likes: "curtidas",
    views: "visualizações",
    reply: "Responder",
    like: "Curtir",
    share: "Compartilhar",
    popularTopics: "Tópicos Populares",
    recentActivity: "Atividade Recente",
    topContributors: "Principais Colaboradores",
    trending: "Tendência"
  }
};

export default function CommunityPage({ onNavigate, language }: CommunityPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[language];

  const posts = [
    {
      id: 1,
      category: 'pig',
      author: {
        name: 'Maria Santos',
        role: 'Pig Farmer',
        avatar: 'MS',
        badge: 'Expert'
      },
      title: 'Best vaccination schedule for young pigs?',
      content: 'I\'m looking for advice on the optimal vaccination schedule for piglets. What has worked best for your farm?',
      timestamp: '2 hours ago',
      likes: 15,
      replies: 8,
      views: 142,
      tags: ['vaccination', 'piglets', 'health'],
      trending: true
    },
    {
      id: 2,
      category: 'poultry',
      author: {
        name: 'Dr. João Silva',
        role: 'Veterinarian',
        avatar: 'JS',
        badge: 'Veterinary Expert'
      },
      title: 'Preventing respiratory diseases in chickens',
      content: 'Key strategies to prevent respiratory infections in poultry during humid weather conditions.',
      timestamp: '4 hours ago',
      likes: 32,
      replies: 12,
      views: 298,
      tags: ['respiratory', 'chickens', 'prevention'],
      trending: false
    },
    {
      id: 3,
      category: 'pig',
      author: {
        name: 'Carlos Mendoza',
        role: 'Pig Farmer',
        avatar: 'CM',
        badge: 'Top Contributor'
      },
      title: 'Feed cost optimization techniques',
      content: 'Sharing my experience with reducing feed costs while maintaining nutrition quality.',
      timestamp: '6 hours ago',
      likes: 28,
      replies: 15,
      views: 187,
      tags: ['feed', 'cost', 'nutrition'],
      trending: true
    },
    {
      id: 4,
      category: 'veterinary',
      author: {
        name: 'Dr. Ana Rodriguez',
        role: 'Veterinarian',
        avatar: 'AR',
        badge: 'Veterinary Expert'
      },
      title: 'Early signs of African Swine Fever',
      content: 'Important clinical signs to watch for. Early detection can save your entire herd.',
      timestamp: '8 hours ago',
      likes: 45,
      replies: 23,
      views: 456,
      tags: ['ASF', 'early-detection', 'symptoms'],
      trending: true
    }
  ];

  const popularTopics = [
    { name: 'Vaccination', count: 156 },
    { name: 'Feed Management', count: 124 },
    { name: 'Disease Prevention', count: 98 },
    { name: 'Biosecurity', count: 87 },
    { name: 'Housing Design', count: 65 }
  ];

  const topContributors = [
    { name: 'Dr. João Silva', posts: 45, badge: 'Veterinary Expert' },
    { name: 'Maria Santos', posts: 38, badge: 'Expert Farmer' },
    { name: 'Carlos Mendoza', posts: 32, badge: 'Top Contributor' }
  ];

  const filterPosts = (category: string) => {
    if (category === 'all') return posts;
    return posts.filter(post => post.category === category);
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Veterinary Expert': return 'bg-blue-100 text-blue-700';
      case 'Expert Farmer': return 'bg-green-100 text-green-700';
      case 'Top Contributor': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const PostCard = ({ post }: { post: any }) => (
    <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary text-white text-sm">
              {post.author.avatar}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">{post.author.name}</span>
              <Badge className={`${getBadgeColor(post.author.badge)} border-0 text-xs`}>
                {post.author.badge}
              </Badge>
              {post.trending && <Badge className="bg-red-100 text-red-700 border-0 text-xs">🔥 {t.trending}</Badge>}
            </div>
            <p className="text-xs text-muted-foreground">{post.author.role} • {post.timestamp}</p>
          </div>
        </div>
        <CardTitle className="text-lg leading-tight">{post.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4">{post.content}</p>
        
        {/* Tags */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {post.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs whitespace-nowrap">
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{post.views} {t.views}</span>
          </div>
          <div className="flex items-center gap-1">
            <ThumbsUp className="w-4 h-4" />
            <span>{post.likes} {t.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            <span>{post.replies} {t.replies}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Heart className="w-4 h-4 mr-1" />
            {t.like}
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Reply className="w-4 h-4 mr-1" />
            {t.reply}
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Share className="w-4 h-4 mr-1" />
            {t.share}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b px-4 py-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('farmer-dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-semibold">{t.community}</h1>
          <div className="ml-auto">
            <Button size="sm" className="bg-primary text-white">
              <Plus className="w-4 h-4 mr-1" />
              {t.newPost}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto">
        {/* Search and Filter */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-green-50">
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-primary">1,247</div>
              <div className="text-xs text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-500">456</div>
              <div className="text-xs text-muted-foreground">Discussions</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-500">2,341</div>
              <div className="text-xs text-muted-foreground">Answers</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-4">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all" className="text-xs">
              <Users className="w-4 h-4 mr-1" />
              All
            </TabsTrigger>
            <TabsTrigger value="pig" className="text-xs">
              🐷 Pigs
            </TabsTrigger>
            <TabsTrigger value="poultry" className="text-xs">
              🐔 Poultry
            </TabsTrigger>
            <TabsTrigger value="veterinary" className="text-xs">
              🏥 Vet
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {/* Popular Topics */}
            <Card className="border-0 shadow-md">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  {t.popularTopics}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {popularTopics.map((topic, index) => (
                    <Button key={index} variant="outline" size="sm" className="whitespace-nowrap">
                      {topic.name} ({topic.count})
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {filterPosts('all').map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </TabsContent>

          <TabsContent value="pig" className="space-y-4">
            {filterPosts('pig').map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </TabsContent>

          <TabsContent value="poultry" className="space-y-4">
            {filterPosts('poultry').map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </TabsContent>

          <TabsContent value="veterinary" className="space-y-4">
            {filterPosts('veterinary').map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </TabsContent>
        </Tabs>

        {/* Top Contributors */}
        <div className="p-4">
          <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-500" />
                {t.topContributors}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{contributor.name}</p>
                      <p className="text-xs text-muted-foreground">{contributor.posts} posts</p>
                    </div>
                    <Badge className={`${getBadgeColor(contributor.badge)} border-0 text-xs`}>
                      {contributor.badge}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNavigation 
        currentPage="community" 
        onNavigate={onNavigate} 
        userRole="farmer" 
      />
    </div>
  );
}