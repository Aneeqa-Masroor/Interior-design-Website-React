import { useState } from 'react';
import { Link, useParams, Routes, Route } from 'react-router-dom';
import { FaArrowLeft, FaExpand } from 'react-icons/fa';

// Gallery Main Page
const Gallery = () => {
  const categories = [
    {
      id: 'bedroom',
      title: 'Suite',
      image: 'https://i.pinimg.com/1200x/31/7a/8b/317a8bfd4a2b43b93967e70d62af576c.jpg',
      count: '12 Designs',
      description: 'Luxurious bedroom suites that blend comfort with elegance'
    },
    {
      id: 'bathroom',
      title: 'Bath Suite',
      image: 'https://i.pinimg.com/736x/08/90/25/089025f460395fac55cbba1a325ebc1a.jpg',
      count: '8 Designs',
      description: 'Spa-like bathrooms for ultimate relaxation'
    },
    {
      id: 'dining-hall',
      title: 'Dining Hall',
      image: 'https://i.pinimg.com/1200x/70/5c/e4/705ce4b48403b6cd7a36c4ec86ac17ce.jpg',
      count: '15 Designs',
      description: 'Elegant dining spaces for memorable gatherings'
    },
    {
      id: 'culinary-space',
      title: 'Culinary Space',
      image: 'https://i.pinimg.com/1200x/ac/fd/5d/acfd5dc0f17a054754101ff12ae459e9.jpg',
      count: '10 Designs',
      description: 'Functional and beautiful kitchen designs'
    },
    {
      id: 'lounge',
      title: 'Lounge',
      image: 'https://i.pinimg.com/1200x/9a/20/c0/9a20c026f1d9eb0363fb845a6ce47dcb.jpg',
      count: '14 Designs',
      description: 'Cozy living areas for relaxation and entertainment'
    },
    {
      id: 'workspace',
      title: 'Workspace',
      image: 'https://i.pinimg.com/1200x/73/eb/d6/73ebd604b014ccd93f2ffcfb65c5d9ea.jpg',
      count: '9 Designs',
      description: 'Productive and inspiring home office designs'
    },
    {
      id: 'dressing-suite',
      title: 'Dressing Suite',
      image: 'https://i.pinimg.com/1200x/25/fb/68/25fb6872c61f52004ad7a2f2c2780698.jpg',
      count: '7 Designs',
      description: 'Luxurious walk-in closets and dressing rooms'
    },
    {
      id: 'outdoor-living',
      title: 'Outdoor Living',
      image: 'https://i.pinimg.com/736x/9f/8e/6f/9f8e6f62cda4f5ff77f3c286a9d83212.jpg',
      count: '11 Designs',
      description: 'Beautiful outdoor spaces for relaxation'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F4F0]">
  {/* Header */}
  <div className="relative w-full h-screen overflow-hidden mt-[-52px]">
    {/* Background Image with Gradient Overlay */}
    <div className="absolute inset-0">
      <img
        src="/TheTimelessHaven.jpg" 
        alt="Elegant interior design gallery"
        className="w-full h-[520px] object-cover border-b-1 border-[#71142A] shadow-lg"
        style={{borderBottomRightRadius: "100px"}}
      />
      <div 
        className="absolute w-full h-[520px] inset-0 bg-gradient-to-r from-[#56131B]/20 via-[#ac3651]/10 to-[#56131B]/20" 
        style={{borderBottomRightRadius: "100px"}}
      ></div>
    </div>

    {/* Content Overlay */}
    <div className="absolute inset-0 flex items-center justify-center text-center">
      <div className="max-w-4xl px-4">
        <h1 className="pt-10 text-5xl md:text-6xl font-playfair font-medium mb-4 text-[#78492b] drop-shadow-lg">
          Our Gallery
        </h1>
        <p className="text-xl max-w-2xl mx-auto mb-8 text-[#dad7cd] drop-shadow-md">
          Explore our curated collection of interior design masterpieces
        </p>
        <div className="w-24 h-1 bg-[#603d23] mx-auto"></div>
      </div>
    </div>
  </div>

  {/* Rest of your gallery content remains the same */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/gallery/${category.id}`}
          className="group block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-[#E3C8AE] hover:border-[#A77F60]"
        >
          <div className="relative overflow-hidden">
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-playfair font-medium text-white mb-2">
                  {category.title}
                </h3>
                <p className="text-[#E3C8AE] text-sm">{category.count}</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <p className="text-[#5A5A5A]">{category.description}</p>
            <div className="flex items-center mt-4 text-[#A77F60] group-hover:text-[#56131B] transition-colors">
              <span className="text-sm font-medium">View Collection</span>
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
</div>
  );
};

// Individual Category Page
const CategoryGallery = () => {
  const { categoryId } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);

  // Sample images for each category - USE THIS ARRAY
  const categoryImages = {
    'bedroom': [
      'https://i.pinimg.com/736x/4a/70/f4/4a70f405a23e39c21903499e2f00a47e.jpg',
      'https://i.pinimg.com/736x/63/03/9d/63039d883f7d0bb57567f61e580f78c4.jpg',
      'https://i.pinimg.com/736x/c6/be/1c/c6be1c63dcb062fe98a48ebc602c139d.jpg',
      'https://i.pinimg.com/736x/f3/6b/3f/f36b3f348e4209347a0a926eb8edadd9.jpg',
      'https://i.pinimg.com/1200x/48/03/85/48038575684187710c4c35dbe1780671.jpg',
      'https://i.pinimg.com/736x/d8/f6/33/d8f63387aef392e78561323b3092c48e.jpg',
      'https://i.pinimg.com/736x/0f/d9/a8/0fd9a81fda0740b597e7632122f2502c.jpg',
      'https://i.pinimg.com/736x/dc/e9/0f/dce90f8b8ba8eb5782b971251a03245d.jpg',
      'https://i.pinimg.com/736x/68/5b/19/685b19e90495438358f4d055f81d8db8.jpg',
      'https://i.pinimg.com/1200x/2d/57/ef/2d57ef777efe08cc02c747a13135cea8.jpg',
      'https://i.pinimg.com/736x/80/f6/a3/80f6a36f342eeddc3f5c908a41a6d763.jpg',
      'https://i.pinimg.com/736x/f8/9e/07/f89e074efb7003d5beae91cd8387b227.jpg',
      'https://i.pinimg.com/736x/28/65/d7/2865d76e5baf793aea4abec7b68a65ef.jpg',
      'https://i.pinimg.com/736x/e1/54/52/e1545268d38a618b79854c9b35f57fee.jpg',
      'https://i.pinimg.com/736x/ad/93/d2/ad93d252e86eb513c924e3151cc44a3b.jpg',
      'https://i.pinimg.com/736x/84/bd/22/84bd2289db940b74f3ad5518d8501c1c.jpg',
      'https://i.pinimg.com/1200x/75/3b/f8/753bf8f9b76016a0e9dd84fb2f3ee5be.jpg',
      'https://i.pinimg.com/736x/55/2e/00/552e003c8407d9fbb3424ac23ac953bf.jpg',
      'https://i.pinimg.com/736x/5f/60/1b/5f601be620a0de415a03c114c6c43e8c.jpg',
      'https://i.pinimg.com/736x/f1/03/72/f1037270fdc6049a847528341d3b80ee.jpg',
      'https://i.pinimg.com/736x/3b/3b/51/3b3b514a64ea4e947241d10a030f559a.jpg'
    ],
    'bathroom': [
      'https://i.pinimg.com/736x/08/90/25/089025f460395fac55cbba1a325ebc1a.jpg',
      'https://i.pinimg.com/1200x/aa/26/b2/aa26b2b79d47bf009bc2caa82a10eb87.jpg',
      'https://i.pinimg.com/1200x/4c/4b/5a/4c4b5a343bd8c9f407976154292c206f.jpg',
      'https://i.pinimg.com/736x/ba/f7/b4/baf7b4d28028cbccdaac297cace7c271.jpg',
      'https://i.pinimg.com/736x/64/e1/c8/64e1c87c876bf5a2a0aae6aecc12b38c.jpg',
      'https://i.pinimg.com/736x/36/69/19/3669196887e5a36cd181f6a0758c429a.jpg',
      'https://i.pinimg.com/736x/63/54/63/635463c3c54092cf0837bab0a3c0adc9.jpg',
      'https://i.pinimg.com/1200x/8f/c8/9e/8fc89e48c1301e0694ab5f165116212f.jpg',
      'https://i.pinimg.com/736x/3a/ba/12/3aba124593c44bb2d4543e717da4357c.jpg',
      'https://i.pinimg.com/736x/9e/d8/c9/9ed8c932deb21225057414cb03cabedd.jpg',
      'https://i.pinimg.com/736x/e6/92/c6/e692c60c13f97857b096527a021add72.jpg',
      'https://i.pinimg.com/736x/bb/f5/1d/bbf51deca4f802706033f484eddad1e2.jpg',
      'https://i.pinimg.com/736x/65/c1/1b/65c11b367cee207d26e46d6892a0facb.jpg',
      'https://i.pinimg.com/736x/d4/30/93/d430933e6f465d486e4cdd6da082c1b3.jpg',
      'https://i.pinimg.com/1200x/67/39/14/67391449013fa9e5011a48496fac429a.jpg'
    ],
    'dining-hall': [
      'https://i.pinimg.com/736x/70/5c/e4/705ce4b48403b6cd7a36c4ec86ac17ce.jpg',
      'https://i.pinimg.com/736x/a1/0b/52/a10b52449379db1ca80add4f0266fa9e.jpg',
      'https://i.pinimg.com/736x/6e/89/9d/6e899dba06e6d934c76c1145d656ae44.jpg',
      'https://i.pinimg.com/736x/18/15/c9/1815c93933a39084be760525d6e32ff5.jpg',
      'https://i.pinimg.com/1200x/a5/ca/29/a5ca29ae385d7b622a3f06fd4bcd9ec7.jpg',
      'https://i.pinimg.com/736x/a6/cf/cf/a6cfcf207a2bb7c3f260c5d269b741ad.jpg',
      'https://i.pinimg.com/736x/ae/ef/c8/aeefc8b1f6fe98ab77d12b928cf04dcf.jpg',
      'https://i.pinimg.com/1200x/e3/b8/9d/e3b89ddf981d01b88c452eb396e1c391.jpg',
      'https://i.pinimg.com/736x/90/3e/9b/903e9b5b4afdecf6ff43859afcecffd3.jpg',
      'https://i.pinimg.com/736x/8d/e4/45/8de44565c86e5e6aa072d85f471e538c.jpg',
      'https://i.pinimg.com/736x/d7/75/fe/d775fe3c8f8e89f125d20b3918f866ab.jpg',
      'https://i.pinimg.com/1200x/18/5b/52/185b52879effa01f3ec04433cf0e0355.jpg'
    ],
    'culinary-space': [
      'https://i.pinimg.com/1200x/09/dd/a7/09dda7772c2e69e98eb1c198259b7226.jpg',
      'https://i.pinimg.com/736x/1d/06/14/1d06145d9a1cc00a2b93f9147119acc1.jpg',
      'https://i.pinimg.com/736x/78/c8/df/78c8df7540d210e9e032c3d24af6afc7.jpg',
      'https://i.pinimg.com/736x/d8/4b/17/d84b17873cb4a4e11b15d83122ed3501.jpg',
      'https://i.pinimg.com/736x/c8/21/57/c821577c288d65f170ddb8eb308be950.jpg',
      'https://i.pinimg.com/1200x/d6/eb/8b/d6eb8bf10609d4bc2e44bd4a2f6280ec.jpg',
      'https://i.pinimg.com/736x/55/2f/f9/552ff929731a7ef6a2c808538fff0d9c.jpg',
      'https://i.pinimg.com/1200x/0f/a4/f2/0fa4f222d5c94f2b325d7a85cf6b792d.jpg',
      'https://i.pinimg.com/736x/5a/e1/c6/5ae1c65c66a094db36d4e88bc51f9e32.jpg',
      'https://i.pinimg.com/736x/62/58/8e/62588e30def191b5aa2d2ae6648290a6.jpg',
      'https://i.pinimg.com/1200x/ea/74/e4/ea74e47cd9f2904e2f695caf3d3cddbf.jpg',
      'https://i.pinimg.com/736x/a5/6c/b9/a56cb97e1512d872c425a182bc50c3d4.jpg'
    ],
    'lounge': [
      'https://i.pinimg.com/1200x/9a/20/c0/9a20c026f1d9eb0363fb845a6ce47dcb.jpg',
      'https://i.pinimg.com/736x/b1/97/02/b19702ff08a064442d24ae9fc67b16d8.jpg',
      'https://i.pinimg.com/736x/7a/d4/58/7ad458eaf4186b092576f788ba98f6be.jpg',
      'https://i.pinimg.com/736x/00/dc/c8/00dcc88b701a831acaaf275837abc699.jpg',
      'https://i.pinimg.com/1200x/2b/69/10/2b6910744d5a9559eaefd518b0bce69a.jpg',
      'https://i.pinimg.com/1200x/f8/44/a4/f844a4064fe2c4dfde72263bfedb4ade.jpg',
      'https://i.pinimg.com/1200x/87/f4/61/87f4617abd3b2b3df0a6d6f8f896f49e.jpg',
      'https://i.pinimg.com/736x/17/13/f8/1713f8e5e6355e09f1491dd1347ed2e5.jpg',
      'https://i.pinimg.com/736x/80/d4/f4/80d4f43754b20bf4ff86649a129a0de1.jpg',
      'https://i.pinimg.com/736x/8a/74/6c/8a746cd67e6e750db761f27c629f674f.jpg',
      'https://i.pinimg.com/1200x/8e/cf/f7/8ecff71ffd6b62d82084f18cbe08f205.jpg',
      'https://i.pinimg.com/736x/e5/86/c3/e586c3599ecd6ef9a545bf65679c730d.jpg'
    ],
    'workspace': [
      'https://i.pinimg.com/736x/da/b2/5e/dab25e4f6a8b9dfcbd6d6a1413fd0c21.jpg',
      'https://i.pinimg.com/1200x/7e/cb/6f/7ecb6fe63ae93de4c15efffed0ed0743.jpg',
      'https://i.pinimg.com/1200x/5a/56/b1/5a56b19d55b28f3806712db2fa517b5b.jpg',
      'https://i.pinimg.com/1200x/32/89/bd/3289bd40c2216d40ed635183cbe0fc3e.jpg',
      'https://i.pinimg.com/1200x/98/76/79/987679cf4377673a156a4750b84914af.jpg',
      'https://i.pinimg.com/1200x/b8/19/d1/b819d1483c4ed0570b4ed195301318e5.jpg',
      'https://i.pinimg.com/1200x/d2/46/76/d24676296cb56fd34904426bc38cf60b.jpg',
      'https://i.pinimg.com/736x/5e/38/25/5e3825344a30520f77bb3545590fe5bb.jpg',
      'https://i.pinimg.com/736x/fb/0e/a9/fb0ea9c2de168d3a72212fbc93f85749.jpg',
      'https://i.pinimg.com/736x/0b/d4/86/0bd486cf537c05321deda3f31a5f38ac.jpg',
      'https://i.pinimg.com/736x/0e/0c/9a/0e0c9a6f45fae14c856a1c2496014acc.jpg',
      'https://i.pinimg.com/736x/f3/fe/a3/f3fea302ee04fe6409e8f57b5f19a8ad.jpg',
      'https://i.pinimg.com/736x/2b/8f/94/2b8f943457528e5d237d5aeb6e64fc01.jpg',
      'https://i.pinimg.com/736x/55/d6/9e/55d69e1facbce6654705afb567193b43.jpg',
      'https://i.pinimg.com/736x/65/10/69/65106941305a4e590172f4ac0ce0039c.jpg'
    ],
    'dressing-suite': [
      'https://i.pinimg.com/736x/1d/03/60/1d0360a62b9effa0fb11a2d320c9a1cd.jpg',
      'https://i.pinimg.com/736x/e3/ed/21/e3ed2103089e6642730aca8127417155.jpg',
      'https://i.pinimg.com/736x/f0/34/ed/f034ed64d2485e12e43bb3c644ab9be9.jpg',
      'https://i.pinimg.com/1200x/b3/9c/4c/b39c4c7933adc0fe06afa8db309c00e9.jpg',
      'https://i.pinimg.com/736x/1f/52/ba/1f52babe51dc094d6a3f32256ded6ef8.jpg',
      'https://i.pinimg.com/736x/48/71/d4/4871d4eacca267069ff4ab6506655b6e.jpg',
      'https://i.pinimg.com/736x/71/2c/cb/712ccb5a4d094facfc27c35260041219.jpg',
      'https://i.pinimg.com/736x/31/ff/f4/31fff4e82a2c9b09abf8b1fd450dc315.jpg',
      'https://i.pinimg.com/736x/7b/06/1d/7b061d179fd4e808b3b4f38b5dc3f4da.jpg',
      'https://i.pinimg.com/736x/4b/82/cf/4b82cfae62532ff0d8dee6bfa342041f.jpg',
      'https://i.pinimg.com/736x/ec/e7/cb/ece7cb60c4a2e0ca366a3619f2b2856c.jpg',
      'https://i.pinimg.com/736x/76/16/75/76167591f6fdd95013fee61afb0a872a.jpg'
    ],
    'outdoor-living': [
      'https://i.pinimg.com/736x/71/0d/3d/710d3d2d002ed2b1e29690dfa252cf75.jpg',
      'https://i.pinimg.com/736x/dd/1b/1e/dd1b1e62b903dbcc640c6073fd092981.jpg',
      'https://i.pinimg.com/736x/9f/65/31/9f6531e44ab0958e2e282cf4ab9886aa.jpg',
      'https://i.pinimg.com/1200x/61/d9/b1/61d9b10095bee613f4af5c8c0c9a9e68.jpg',
      'https://i.pinimg.com/736x/0d/7c/1f/0d7c1f882a934063ff074a39e53789ff.jpg',
      'https://i.pinimg.com/736x/0a/d9/1f/0ad91f4831b24842a0f6013b8d8cd2cd.jpg',
      'https://i.pinimg.com/736x/c9/2c/27/c92c2731b5cdc95d303aaa6dd1addd8c.jpg',
      'https://i.pinimg.com/736x/6a/1d/82/6a1d821580397c83b694c8671017728c.jpg',
      'https://i.pinimg.com/736x/d8/48/db/d848db444668d2e97ba1943aa52d532c.jpg'
    ],
      'exterior-look' : [
        'https://i.pinimg.com/736x/36/6a/99/366a99b33a2c986e7d92db9c7d47d0a5.jpg',
        'https://i.pinimg.com/1200x/85/40/8a/85408a5518362388f1c06ad6a5b429b8.jpg',
        'https://i.pinimg.com/736x/4d/82/ac/4d82ac2618a6added7fea05b8870d899.jpg',
        'https://i.pinimg.com/736x/1d/0a/7f/1d0a7f615e20434949df959d193810d1.jpg',
        'https://i.pinimg.com/736x/7c/27/91/7c279125ec29eae9ee22059293cd3d0d.jpg',
        'https://i.pinimg.com/1200x/95/34/76/9534766d5e69029767600628f418808a.jpg',
        'https://i.pinimg.com/736x/cb/96/19/cb96190c942affb97c06df2f7b6f52da.jpg',
        'https://i.pinimg.com/1200x/43/43/de/4343dee2d5b578d9dc669e48535dc440.jpg',
        'https://i.pinimg.com/736x/b3/0c/35/b30c35e9844844fbb7d0f2b8e2aa5b58.jpg'
      ]
    
  };

  const categoryTitles = {
    'bedroom': 'Luxury Suites',
    'bathroom': 'Bath Suites',
    'dining-hall': 'Dining Halls',
    'culinary-space': 'Culinary Spaces',
    'lounge': 'Lounges',
    'workspace': 'Workspaces',
    'dressing-suite': 'Dressing Suites',
    'outdoor-living': 'Outdoor Living',
    'exterior-look' : 'Exterior Look'
  };

  const images = categoryImages[categoryId] || [];

  return (
    <div className="min-h-screen bg-[#F8F4F0]">
  {/* Header */}
  <div className="relative w-full h-screen overflow-hidden mt-[-55px]">
    {/* Background Image with Gradient Overlay */}
    <div className="absolute inset-0">
      <img
        src="/hero.jpg" 
        alt="Elegant interior design"
        className="w-full h-[480px] object-cover border-b-1 border-[#71142A] shadow-lg"
        style={{borderBottomRightRadius: "100px"}}
      />
      <div 
        className="absolute w-full h-[480px] inset-0 bg-gradient-to-r from-[#56131B]/20 via-[#ac3651]/10 to-[#56131B]/20" 
        style={{borderBottomRightRadius: "100px"}}
      ></div>
    </div>

    {/* Content Overlay */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-center max-w-4xl px-4">
        <Link
          to="/gallery"
          className="inline-flex items-center text-[#E3C8AE] hover:text-white mb-6 transition-colors bg-[#56131B]/70 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <FaArrowLeft className="mr-2" />
          Back to Gallery
        </Link>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-medium mb-4 text-[#fefae0] drop-shadow-lg text-shadow-sm">
          {categoryTitles[categoryId]}
        </h1>
        <p className="text-lg md:text-xl text-[#E3C8AE] drop-shadow-md">
          {images.length} stunning designs
        </p>
      </div>
    </div>
  </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20" style={{marginTop: '-24px'}}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`${categoryTitles[categoryId]} design ${index + 1}`}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <FaExpand className="text-white text-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-full">
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-[#56131B] text-[#E3C8AE] p-2 rounded-full hover:bg-[#71142A] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Gallery Router Component
const GalleryRouter = () => {
  return (
    <Routes>
      <Route index element={<Gallery />} />
      <Route path=":categoryId" element={<CategoryGallery />} />
    </Routes>
  );
};

export default GalleryRouter;