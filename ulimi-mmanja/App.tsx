import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, Home, Sprout, Stethoscope, Users, Shield, LogOut, 
  Plus, X, Camera, Send, ChevronRight, MapPin, Droplets, 
  ThermometerSun, Loader2, Trash2, Save, ArrowLeft, Upload, FileText, Calendar, Clock, Globe, BookOpen, TrendingUp, Phone, RotateCw, Pencil, CheckCircle2
} from 'lucide-react';
import { 
  Language, User, UserRole, Farm, FarmType, FarmRecord, 
  DiagnosisHistoryItem, Translation, ChatMessage 
} from './types';
import { TRANSLATIONS, ANIMAL_STUDY_DATA, CROP_STUDY_DATA, MOCK_MARKET_PRICES, CROPS_LIST, ANIMALS_LIST } from './constants';
import { backend } from './services/backend';
import { analyzeImage, getChatReply, generateCropRotationPlan } from './services/geminiService';

// -- Components --

function AuthScreen({ onLogin, language, setLanguage, t }: any) {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (isLogin) {
                const user = await backend.login(name, password);
                onLogin(user);
            } else {
                const cleanPhone = phone.replace(/\s/g, '');
                
                if (!cleanPhone) {
                    setError('Phone number is required / Nambala ya foni ikufunika');
                    setLoading(false);
                    return;
                }

                // Validate Phone: Must start with 0 or +265 and have 9 digits following
                // Matches: 0991234567 or +265991234567
                const isValidPhone = /^(0|\+265)\d{9}$/.test(cleanPhone);

                if (!isValidPhone) {
                    setError('Invalid phone number. Start with 0 or +265 (e.g., 099... or +26599...) / Nambala ya foni yolakwika');
                    setLoading(false);
                    return;
                }

                const user = await backend.register({
                    id: Date.now().toString(),
                    name,
                    password,
                    phoneNumber: cleanPhone,
                    role: UserRole.FARMER,
                    location: 'Malawi',
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`
                });
                onLogin(user);
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-green-800">ULIMI M'MANJA</h1>
                    <button onClick={() => setLanguage(language === Language.ENGLISH ? Language.CHICHEWA : Language.ENGLISH)} className="text-sm text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full">
                        {language === Language.ENGLISH ? 'Switch to Chichewa' : 'Sinthani ku English'}
                    </button>
                </div>
                <h2 className="text-xl font-semibold mb-4">{isLogin ? t.login : t.register}</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name / Dzina</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border" required />
                    </div>
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone / Foni</label>
                            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border" required placeholder="099..." />
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password / Chinsinsi</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-3 border" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-bold">
                        {loading ? <Loader2 className="animate-spin mx-auto" /> : (isLogin ? t.login : t.register)}
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-green-600 hover:text-green-800 text-sm">
                        {isLogin ? "New user? Create account" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function Dashboard({ user, farms, t, setView, setSelectedFarm }: any) {
    return (
        <div>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">{t.welcome}, {user.name.split(' ')[0]}!</h2>
                <p className="text-gray-600">Here's what's happening on your farm today.</p>
            </div>
            
            {/* Weather Widget (Mock) */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg mb-8 flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold mb-1">Lilongwe, Malawi</h3>
                    <p className="text-blue-100">Partly Cloudy</p>
                    <h1 className="text-4xl font-bold mt-2">28°C</h1>
                </div>
                <ThermometerSun size={64} className="text-blue-200 opacity-80" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div onClick={() => setView('farms')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-full"><Sprout /></div>
                        <div>
                            <h3 className="font-bold text-gray-800">{t.myFarms}</h3>
                            <p className="text-sm text-gray-500">{farms.length} Active</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        {farms.slice(0, 3).map((f: Farm) => (
                            <div key={f.id} className="text-sm text-gray-600 flex justify-between">
                                <span>{f.name}</span>
                                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{f.type}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div onClick={() => setView('doctor')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-full"><Stethoscope /></div>
                        <div>
                            <h3 className="font-bold text-gray-800">{t.aiDoctor}</h3>
                            <p className="text-sm text-gray-500">Diagnose Pests & Diseases</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600">Take a photo of your crop or animal for instant advice.</p>
                </div>

                <div onClick={() => setView('rotation')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><RotateCw /></div>
                        <div>
                            <h3 className="font-bold text-gray-800">{t.cropRotation}</h3>
                            <p className="text-sm text-gray-500">Plan 3 seasons ahead</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600">Maximize your yield by rotating crops correctly.</p>
                </div>

                <div onClick={() => setView('market')} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-amber-100 text-amber-600 rounded-full"><TrendingUp /></div>
                        <div>
                            <h3 className="font-bold text-gray-800">{t.marketPrices}</h3>
                            <p className="text-sm text-gray-500">View latest prices</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600">Check current market prices for crops in different districts.</p>
                </div>
            </div>
        </div>
    );
}

function MyFarms({ farms, setFarms, setSelectedFarm, t, user }: any) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newFarmName, setNewFarmName] = useState('');
    const [newFarmType, setNewFarmType] = useState<FarmType>(FarmType.CROP);
    const [newFarmSize, setNewFarmSize] = useState('');
    const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
    const [selectedAnimals, setSelectedAnimals] = useState<string[]>([]);
    const [farmToDelete, setFarmToDelete] = useState<Farm | null>(null);
    
    // Reset state when modal opens
    useEffect(() => {
        if(isAddModalOpen) {
            setNewFarmName('');
            setNewFarmType(FarmType.CROP);
            setNewFarmSize('');
            setSelectedCrops([]);
            setSelectedAnimals([]);
        }
    }, [isAddModalOpen]);

    const handleAddFarm = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Build subtype string based on selection
        let subtypeItems: string[] = [];
        if (newFarmType === FarmType.CROP || newFarmType === FarmType.MIXED) {
            subtypeItems = [...subtypeItems, ...selectedCrops];
        }
        if (newFarmType === FarmType.ANIMAL || newFarmType === FarmType.MIXED) {
            subtypeItems = [...subtypeItems, ...selectedAnimals];
        }

        if (subtypeItems.length === 0) {
            alert("Please select at least one crop or animal.");
            return;
        }

        const newFarm: Farm = {
            id: Date.now().toString(),
            ownerId: user.id,
            name: newFarmName,
            type: newFarmType,
            subtype: subtypeItems.join(', '),
            size: newFarmSize || 'Unknown Size',
            records: []
        };
        await backend.addFarm(newFarm);
        setFarms([...farms, newFarm]);
        setIsAddModalOpen(false);
    };

    const toggleCrop = (crop: string) => {
        if (selectedCrops.includes(crop)) {
            setSelectedCrops(selectedCrops.filter(c => c !== crop));
        } else {
            setSelectedCrops([...selectedCrops, crop]);
        }
    };

    const toggleAnimal = (animal: string) => {
        if (selectedAnimals.includes(animal)) {
            setSelectedAnimals(selectedAnimals.filter(a => a !== animal));
        } else {
            setSelectedAnimals([...selectedAnimals, animal]);
        }
    };

    const handleDeleteClick = (e: React.MouseEvent, farm: Farm) => {
        e.stopPropagation();
        setFarmToDelete(farm);
    };

    const confirmDelete = async () => {
        if (farmToDelete) {
            await backend.deleteFarm(farmToDelete.id);
            setFarms(farms.filter((f: Farm) => f.id !== farmToDelete.id));
            setFarmToDelete(null);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">{t.myFarms}</h2>
                <button onClick={() => setIsAddModalOpen(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2">
                    <Plus size={20} /> {t.addFarm}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {farms.map((farm: Farm) => (
                    <div key={farm.id} onClick={() => setSelectedFarm(farm)} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:bg-green-100 transition">
                                {farm.type === FarmType.ANIMAL ? <Users /> : farm.type === FarmType.MIXED ? <div className="flex"><Sprout size={16}/><Users size={16}/></div> : <Sprout />}
                            </div>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={(e) => handleDeleteClick(e, farm)} 
                                    className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                                    title="Delete Farm"
                                >
                                    <Trash2 size={18} />
                                </button>
                                <ChevronRight className="text-gray-300" />
                            </div>
                        </div>
                        <h3 className="font-bold text-lg text-gray-800 mb-1">{farm.name}</h3>
                        <p className="text-sm text-gray-500 mb-4 line-clamp-1">{farm.subtype} • {farm.size}</p>
                        <div className="flex items-center gap-2 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full w-fit">
                            {farm.records.length} Activities
                        </div>
                    </div>
                ))}
            </div>

            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">{t.addFarm}</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
                        </div>
                        <form onSubmit={handleAddFarm} className="space-y-6">
                            
                            {/* Farm Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Farm Name</label>
                                <input type="text" placeholder="e.g. Chimwemwe's Farm" value={newFarmName} onChange={e => setNewFarmName(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" required />
                            </div>

                            {/* Size / Capacity */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Size / Capacity</label>
                                <input type="text" placeholder="e.g. 5 Acres, 100 Head, 2 Hectares" value={newFarmSize} onChange={e => setNewFarmSize(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" required />
                            </div>

                            {/* Husbandry Type */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Husbandry Type</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <button 
                                        type="button"
                                        onClick={() => setNewFarmType(FarmType.CROP)}
                                        className={`p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 transition ${newFarmType === FarmType.CROP ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                                    >
                                        <Sprout size={20} />
                                        Crop
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setNewFarmType(FarmType.ANIMAL)}
                                        className={`p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 transition ${newFarmType === FarmType.ANIMAL ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                                    >
                                        <Users size={20} />
                                        Animal
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setNewFarmType(FarmType.MIXED)}
                                        className={`p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 transition ${newFarmType === FarmType.MIXED ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                                    >
                                        <div className="flex"><Sprout size={16}/><Users size={16}/></div>
                                        Mixed
                                    </button>
                                </div>
                            </div>

                            {/* Crop Selection */}
                            {(newFarmType === FarmType.CROP || newFarmType === FarmType.MIXED) && (
                                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                                    <h4 className="font-bold text-green-800 mb-3 flex items-center gap-2"><Sprout size={16}/> Select Crops</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {CROPS_LIST.map(crop => (
                                            <button
                                                key={crop}
                                                type="button"
                                                onClick={() => toggleCrop(crop)}
                                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition flex items-center gap-1 ${selectedCrops.includes(crop) ? 'bg-green-600 text-white border-green-600 shadow-sm' : 'bg-white text-gray-600 border-green-200 hover:border-green-400'}`}
                                            >
                                                {selectedCrops.includes(crop) && <CheckCircle2 size={12} />}
                                                {crop}
                                            </button>
                                        ))}
                                    </div>
                                    {selectedCrops.length === 0 && <p className="text-red-500 text-xs mt-2">* Please select at least one crop</p>}
                                </div>
                            )}

                            {/* Animal Selection */}
                            {(newFarmType === FarmType.ANIMAL || newFarmType === FarmType.MIXED) && (
                                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                                    <h4 className="font-bold text-amber-800 mb-3 flex items-center gap-2"><Users size={16}/> Select Livestock</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {ANIMALS_LIST.map(animal => (
                                            <button
                                                key={animal}
                                                type="button"
                                                onClick={() => toggleAnimal(animal)}
                                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition flex items-center gap-1 ${selectedAnimals.includes(animal) ? 'bg-amber-600 text-white border-amber-600 shadow-sm' : 'bg-white text-gray-600 border-amber-200 hover:border-amber-400'}`}
                                            >
                                                {selectedAnimals.includes(animal) && <CheckCircle2 size={12} />}
                                                {animal}
                                            </button>
                                        ))}
                                    </div>
                                    {selectedAnimals.length === 0 && <p className="text-red-500 text-xs mt-2">* Please select at least one animal type</p>}
                                </div>
                            )}

                            <div className="flex gap-3 pt-4 border-t">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold">{t.cancel}</button>
                                <button type="submit" className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold">{t.save}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {farmToDelete && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="text-red-600" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Delete Farm?</h3>
                        <p className="text-gray-500 mb-6">Are you sure you want to delete <span className="font-bold text-gray-800">{farmToDelete.name}</span>? This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setFarmToDelete(null)} className="flex-1 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold">{t.cancel}</button>
                            <button onClick={confirmDelete} className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold">{t.delete}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function FarmDetails({ farm, setFarm, t, isRecordModalOpen, setIsRecordModalOpen }: any) {
    const [recordDesc, setRecordDesc] = useState('');
    const [recordDate, setRecordDate] = useState('');
    const [recordTime, setRecordTime] = useState('');
    const [recordTarget, setRecordTarget] = useState('General');
    const [recordToDelete, setRecordToDelete] = useState<FarmRecord | null>(null);

    // Parse the farm subtype string into an array of items for the dropdown
    // e.g. "Maize, Pigs" -> ["Maize", "Pigs"]
    const farmItems = farm.subtype 
        ? farm.subtype.split(',').map((s: string) => s.trim()).filter((s: string) => s.length > 0) 
        : [];

    useEffect(() => {
        if (isRecordModalOpen) {
            const now = new Date();
            setRecordDate(now.toISOString().split('T')[0]);
            setRecordTime(now.toTimeString().split(' ')[0].substring(0, 5));
            setRecordDesc('');
            setRecordTarget('General');
        }
    }, [isRecordModalOpen]);
    
    const handleAddRecord = async (e: React.FormEvent) => {
        e.preventDefault();
        const newRecord: FarmRecord = {
            id: Date.now().toString(),
            date: `${recordDate} ${recordTime}`,
            description: recordDesc,
            type: 'other',
            relatedItem: recordTarget === 'General' ? undefined : recordTarget
        };
        const updatedFarm = { ...farm, records: [newRecord, ...farm.records] };
        await backend.updateFarm(updatedFarm);
        setFarm(updatedFarm);
        setIsRecordModalOpen(false);
    };

    const handleDeleteRecord = async () => {
        if (!recordToDelete) return;
        const updatedRecords = farm.records.filter((r: FarmRecord) => r.id !== recordToDelete.id);
        const updatedFarm = { ...farm, records: updatedRecords };
        await backend.updateFarm(updatedFarm);
        setFarm(updatedFarm);
        setRecordToDelete(null);
    };

    return (
        <div>
            <button onClick={() => setFarm(null)} className="flex items-center gap-2 text-gray-500 hover:text-green-600 mb-6 transition">
                <ArrowLeft size={20} /> Back to Farms
            </button>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-8 border border-gray-100">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">{farm.name}</h1>
                        <p className="text-gray-500 flex items-center gap-2"><MapPin size={16} /> {farm.subtype} • {farm.size}</p>
                    </div>
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold text-sm uppercase">{farm.type}</div>
                </div>
            </div>

            <button 
                onClick={() => setIsRecordModalOpen(true)}
                className="w-full py-4 bg-green-600 text-white rounded-xl shadow-md hover:bg-green-700 font-bold flex items-center justify-center gap-2 mb-6 transition-all transform hover:scale-[1.01]"
            >
                <Plus size={24} /> {t.createRecord}
            </button>

            <h3 className="font-bold text-stone-800 mb-3">Recent Activity</h3>
            <div className="space-y-4">
                {farm.records.length === 0 ? <p className="text-gray-400 italic">No records yet.</p> : farm.records.map((r: FarmRecord) => (
                    <div key={r.id} className="bg-white p-4 rounded-xl border border-gray-100 flex gap-4 items-start group relative">
                        <div className="bg-gray-100 p-2 rounded-lg h-fit flex-shrink-0"><FileText size={20} className="text-gray-500" /></div>
                        <div className="flex-1">
                            {r.relatedItem && (
                                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full font-semibold mb-1">
                                    {r.relatedItem}
                                </span>
                            )}
                            <p className="font-bold text-gray-800">{r.description}</p>
                            <p className="text-xs text-gray-400 mt-1">{r.date}</p>
                        </div>
                        <button 
                            onClick={(e) => { e.stopPropagation(); setRecordToDelete(r); }}
                            className="absolute top-4 right-4 text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
                            title="Delete Record"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>

            {isRecordModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4">{t.createRecord}</h3>
                        <form onSubmit={handleAddRecord} className="space-y-4">
                            
                            {/* Target Selection Dropdown */}
                            {farmItems.length > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Related Crop/Animal</label>
                                    <select 
                                        value={recordTarget} 
                                        onChange={e => setRecordTarget(e.target.value)} 
                                        className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 outline-none"
                                    >
                                        <option value="General">General Farm Task</option>
                                        {farmItems.map((item: string) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                    <input 
                                        type="date" 
                                        value={recordDate} 
                                        onChange={e => setRecordDate(e.target.value)} 
                                        className="w-full p-3 border rounded-lg" 
                                        required 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                    <input 
                                        type="time" 
                                        value={recordTime} 
                                        onChange={e => setRecordTime(e.target.value)} 
                                        className="w-full p-3 border rounded-lg" 
                                        required 
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea placeholder="Description of activity..." value={recordDesc} onChange={e => setRecordDesc(e.target.value)} className="w-full p-3 border rounded-lg h-32" required />
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setIsRecordModalOpen(false)} className="flex-1 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold">{t.cancel}</button>
                                <button type="submit" className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold">{t.save}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {recordToDelete && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="text-red-600" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Delete Record?</h3>
                        <p className="text-gray-500 mb-6">Are you sure you want to delete this record?</p>
                        <div className="flex gap-3">
                            <button onClick={() => setRecordToDelete(null)} className="flex-1 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold">{t.cancel}</button>
                            <button onClick={handleDeleteRecord} className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold">{t.delete}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function AIDoctor({ user, language, t }: any) {
    const [mode, setMode] = useState<'chat' | 'analyze' | 'history'>('chat');
    const [subMode, setSubMode] = useState<'crop' | 'animal' | 'soil'>('crop');
    const [messages, setMessages] = useState<ChatMessage[]>([{id: '0', sender: 'AI', text: 'Hello! I am your AI Farm Doctor. How can I help you today?', isMe: false, timestamp: Date.now()}]);
    const [inputText, setInputText] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [diagnosis, setDiagnosis] = useState<any>(null);
    const [history, setHistory] = useState<DiagnosisHistoryItem[]>([]);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [currentDiagnosisMode, setCurrentDiagnosisMode] = useState<'crop' | 'animal' | 'soil'>('crop');

    useEffect(() => {
        if (mode === 'history' && user) {
            setLoadingHistory(true);
            backend.getDiagnoses(user.id).then(data => {
                setHistory(data);
                setLoadingHistory(false);
            });
        }
    }, [mode, user]);

    const handleSend = async () => {
        if (!inputText.trim()) return;
        const newMsg: ChatMessage = { id: Date.now().toString(), sender: 'Me', text: inputText, isMe: true, timestamp: Date.now() };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');
        
        try {
            const reply = await getChatReply(inputText, language);
            const aiMsg: ChatMessage = { id: (Date.now()+1).toString(), sender: 'AI', text: reply || 'Sorry, I did not understand.', isMe: false, timestamp: Date.now() };
            setMessages(prev => [...prev, aiMsg]);
        } catch (e) {
            console.error(e);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setAnalyzing(true);
            try {
                const result = await analyzeImage(e.target.files[0], subMode, language);
                setDiagnosis(result);
                setCurrentDiagnosisMode(subMode);
                
                // Save to history
                const newHistoryItem: DiagnosisHistoryItem = {
                    id: Date.now().toString(),
                    userId: user.id,
                    timestamp: Date.now(),
                    mode: subMode,
                    result: result
                };
                await backend.saveDiagnosis(newHistoryItem);

            } catch (err) {
                alert("Analysis failed. Please try again.");
            } finally {
                setAnalyzing(false);
            }
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="flex border-b overflow-x-auto">
                 <button onClick={() => setMode('chat')} className={`flex-1 py-4 font-bold text-center min-w-[100px] ${mode === 'chat' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-500 hover:bg-gray-50'}`}>Chat Assistant</button>
                 <button onClick={() => setMode('analyze')} className={`flex-1 py-4 font-bold text-center min-w-[100px] ${mode === 'analyze' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-500 hover:bg-gray-50'}`}>Image Diagnosis</button>
                 <button onClick={() => setMode('history')} className={`flex-1 py-4 font-bold text-center min-w-[100px] ${mode === 'history' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-500 hover:bg-gray-50'}`}>History</button>
             </div>

             {mode === 'chat' && (
                 <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map(m => (
                            <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-xl ${m.isMe ? 'bg-green-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'}`}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t flex gap-2">
                        <input value={inputText} onChange={e => setInputText(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Ask about farming..." className="flex-1 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-green-500" />
                        <button onClick={handleSend} className="bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"><Send size={20} /></button>
                    </div>
                 </>
             )}
             
             {mode === 'analyze' && (
                 <div className="flex-1 p-6 overflow-y-auto">
                     {!diagnosis ? (
                         <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                             
                             <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-xl">
                                <button onClick={() => setSubMode('crop')} className={`px-4 py-2 rounded-lg text-sm font-bold transition ${subMode === 'crop' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>{t.crop}</button>
                                <button onClick={() => setSubMode('animal')} className={`px-4 py-2 rounded-lg text-sm font-bold transition ${subMode === 'animal' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>{t.animal}</button>
                                <button onClick={() => setSubMode('soil')} className={`px-4 py-2 rounded-lg text-sm font-bold transition ${subMode === 'soil' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>{t.soil}</button>
                             </div>

                             <div className="bg-green-50 p-6 rounded-full">
                                 <Camera size={48} className="text-green-600" />
                             </div>
                             <div>
                                 <h3 className="text-xl font-bold mb-2">Upload a {subMode === 'soil' ? 'Soil' : subMode === 'animal' ? 'Animal' : 'Crop'} Photo</h3>
                                 <p className="text-gray-500 max-w-xs mx-auto">
                                    {subMode === 'soil' 
                                      ? "Take a clear picture of your farm soil for analysis and fertilizer recommendations." 
                                      : "Take a clear picture of the affected crop or animal for instant advice."}
                                 </p>
                             </div>
                             <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                             <button onClick={() => fileInputRef.current?.click()} disabled={analyzing} className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition flex items-center gap-2">
                                 {analyzing ? <Loader2 className="animate-spin" /> : <Upload size={20} />}
                                 {analyzing ? 'Analyzing...' : t.uploadImage}
                             </button>
                         </div>
                     ) : (
                         <div className="space-y-6">
                             <button onClick={() => setDiagnosis(null)} className="text-sm text-gray-500 hover:text-green-600 flex items-center gap-1"><ArrowLeft size={16} /> New Analysis</button>
                             <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                                 <h2 className="text-2xl font-bold text-green-800 mb-2">{diagnosis.title}</h2>
                                 <p className="text-green-700">{diagnosis.description}</p>
                             </div>
                             <div className="grid md:grid-cols-2 gap-6">
                                 <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                                     <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-amber-600">
                                        <Sprout /> {currentDiagnosisMode === 'soil' ? t.organicFertilizer : t.localRemedy}
                                     </h3>
                                     <p className="text-gray-600">{diagnosis.localSolution}</p>
                                 </div>
                                 <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                                     <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-blue-600">
                                        <Stethoscope /> {currentDiagnosisMode === 'soil' ? t.chemicalFertilizer : t.vetMedicine}
                                     </h3>
                                     <p className="text-gray-600">{diagnosis.professionalSolution}</p>
                                 </div>
                             </div>
                             <div className="bg-gray-50 p-5 rounded-xl">
                                 <h3 className="font-bold mb-2">{currentDiagnosisMode === 'soil' ? t.suitableCrops : t.prevention}</h3>
                                 <p className="text-gray-600">{diagnosis.guidance}</p>
                             </div>
                         </div>
                     )}
                 </div>
             )}

             {mode === 'history' && (
                 <div className="flex-1 p-6 overflow-y-auto">
                    <h3 className="font-bold text-lg mb-4 text-gray-800 flex items-center gap-2"><Clock className="text-green-600" /> Diagnosis History</h3>
                    {loadingHistory ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="animate-spin text-green-600 w-8 h-8" />
                        </div>
                    ) : history.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText size={48} className="mx-auto text-gray-300 mb-2" />
                            <p className="text-gray-500 italic">No past diagnoses found.</p>
                            <button onClick={() => setMode('analyze')} className="mt-4 text-green-600 font-bold hover:underline">Start a new analysis</button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {history.map(item => (
                                <div key={item.id} className="border border-gray-200 rounded-xl p-4 hover:bg-green-50 hover:border-green-200 transition cursor-pointer group" onClick={() => { setDiagnosis(item.result); setCurrentDiagnosisMode(item.mode); setMode('analyze'); }}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-gray-800 group-hover:text-green-800 transition">{item.result.title}</h4>
                                        <span className="text-xs text-gray-500 flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full"><Calendar size={12}/> {new Date(item.timestamp).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{item.result.description}</p>
                                    <div className="flex justify-between items-center">
                                        <div className={`text-xs font-bold px-2 py-1 rounded capitalize ${item.mode === 'animal' ? 'bg-amber-100 text-amber-700' : item.mode === 'crop' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {item.mode} Analysis
                                        </div>
                                        <span className="text-green-600 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">View Details <ChevronRight size={14}/></span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                 </div>
             )}
        </div>
    );
}

function Community({ user, t }: any) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadMessages();
        // Poll every 5 seconds to simulate real-time chat in this demo
        const interval = setInterval(loadMessages, 5000);
        return () => clearInterval(interval);
    }, []);

    const loadMessages = async () => {
        const msgs = await backend.getChatMessages();
        setMessages(msgs);
    };

    const handleSend = async () => {
        if (!inputText.trim()) return;
        setLoading(true);
        try {
            const newMsg: ChatMessage = {
                id: Date.now().toString(),
                sender: user.name,
                text: inputText,
                isMe: true, // In a real backend, we'd check user ID, but here we assume 'isMe' logic is handled by display or sender name check
                timestamp: Date.now()
            };
            await backend.addChatMessage(newMsg);
            setInputText('');
            loadMessages();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b bg-green-50">
                <h2 className="font-bold text-green-800 flex items-center gap-2"><Users size={20}/> {t.community}</h2>
                <p className="text-xs text-green-600">Share knowledge with other farmers</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map(msg => {
                    const isMe = msg.sender === user.name;
                    return (
                        <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                            <span className="text-xs text-gray-500 mb-1 px-1">{msg.sender}</span>
                            <div className={`max-w-[80%] p-3 rounded-xl shadow-sm ${isMe ? 'bg-green-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'}`}>
                                {msg.text}
                            </div>
                            <span className="text-[10px] text-gray-400 mt-1 px-1">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                    );
                })}
            </div>

            <div className="p-3 bg-white border-t flex gap-2">
                <input 
                    value={inputText} 
                    onChange={e => setInputText(e.target.value)} 
                    onKeyPress={e => e.key === 'Enter' && handleSend()}
                    placeholder={t.typeMessage}
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button onClick={handleSend} disabled={loading} className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition shadow-md disabled:opacity-50">
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}

function StudyHub({ language, t }: any) {
    const [activeTab, setActiveTab] = useState<'crop' | 'animal'>('crop');
    const [selectedItem, setSelectedItem] = useState<string | null>(null);

    const data = activeTab === 'crop' ? CROP_STUDY_DATA : ANIMAL_STUDY_DATA;
    const items = Object.keys(data);

    return (
        <div className="h-full flex flex-col">
            {!selectedItem ? (
                <>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2"><BookOpen className="text-green-600"/> {t.studyHub}</h2>
                    <div className="flex gap-4 mb-6 border-b border-gray-200">
                        <button onClick={() => setActiveTab('crop')} className={`pb-2 px-4 font-bold text-lg transition ${activeTab === 'crop' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-400'}`}>{t.crop}</button>
                        <button onClick={() => setActiveTab('animal')} className={`pb-2 px-4 font-bold text-lg transition ${activeTab === 'animal' ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-400'}`}>{t.animal}</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.map(item => (
                            <div key={item} onClick={() => setSelectedItem(item)} className="bg-white rounded-xl shadow-sm hover:shadow-md transition cursor-pointer overflow-hidden border border-gray-100 group">
                                <div className="h-40 bg-gray-200 overflow-hidden">
                                    {data[item].image ? (
                                        <img src={data[item].image} alt={item} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                                            {activeTab === 'crop' ? <Sprout size={40}/> : <Users size={40}/>}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg text-gray-800 mb-2">{item}</h3>
                                    <span className="text-green-600 text-sm font-bold flex items-center gap-1">{t.readMore} <ChevronRight size={16}/></span>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-screen">
                    <div className="bg-green-600 text-white p-4 flex items-center gap-4 sticky top-0 z-10">
                        <button onClick={() => setSelectedItem(null)} className="hover:bg-green-700 p-2 rounded-full transition"><ArrowLeft /></button>
                        <h2 className="text-xl font-bold">{selectedItem}</h2>
                    </div>
                    <div className="p-6 md:p-8 max-w-4xl mx-auto">
                        {data[selectedItem].image && (
                            <img src={data[selectedItem].image} alt={selectedItem} className="w-full h-64 md:h-80 object-cover rounded-xl mb-8 shadow-md" />
                        )}
                        <div className="space-y-8">
                            {data[selectedItem].sections[language].map((section: any, idx: number) => (
                                <div key={idx}>
                                    <h3 className="text-xl font-bold text-green-800 mb-3 border-l-4 border-green-500 pl-3">{section.title}</h3>
                                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">{section.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function MarketPrices({ t }: any) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2"><TrendingUp className="text-amber-500"/> {t.marketPrices}</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                        <tr>
                            <th className="p-4 rounded-tl-xl">{t.crop}</th>
                            <th className="p-4">{t.market}</th>
                            <th className="p-4">{t.unit}</th>
                            <th className="p-4">{t.price}</th>
                            <th className="p-4 rounded-tr-xl">Trend</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {MOCK_MARKET_PRICES.map(item => (
                            <tr key={item.id} className="hover:bg-amber-50 transition">
                                <td className="p-4 font-bold text-gray-800">{item.crop}</td>
                                <td className="p-4 text-gray-600">{item.market}</td>
                                <td className="p-4 text-gray-500 text-sm">{item.unit}</td>
                                <td className="p-4 font-mono font-bold text-green-700">{item.price}</td>
                                <td className="p-4">
                                    {item.trend === 'up' && <span className="text-red-500 flex items-center text-xs font-bold"><TrendingUp size={14} className="mr-1"/> High</span>}
                                    {item.trend === 'down' && <span className="text-green-500 flex items-center text-xs font-bold"><TrendingUp size={14} className="mr-1 rotate-180"/> Low</span>}
                                    {item.trend === 'stable' && <span className="text-gray-400 text-xs font-bold">- Stable</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="mt-4 text-xs text-gray-400 italic text-center">Prices are updated weekly. Last update: Today.</p>
        </div>
    );
}

function CropRotationPlanner({ language, t }: any) {
    const [currentCrop, setCurrentCrop] = useState('');
    const [prevCrop, setPrevCrop] = useState('');
    const [soilType, setSoilType] = useState('');
    const [plan, setPlan] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setPlan(null);
        
        try {
            const result = await generateCropRotationPlan(currentCrop, prevCrop, soilType, language);
            setPlan(result);
        } catch (err) {
            setError('Failed to generate plan. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[calc(100vh-140px)]">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <RotateCw className="text-blue-600"/> {t.cropRotation}
                </h2>
                <p className="text-gray-500 text-sm mt-1">Plan your planting for the next 3 seasons to improve soil health and yield.</p>
            </div>

            <div className="p-6">
                <form onSubmit={handleGenerate} className="grid md:grid-cols-3 gap-4 mb-8">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t.currentCrop}</label>
                        <select 
                            value={currentCrop} 
                            onChange={e => setCurrentCrop(e.target.value)} 
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        >
                            <option value="">Select Crop...</option>
                            {CROPS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t.previousCrop}</label>
                        <select 
                            value={prevCrop} 
                            onChange={e => setPrevCrop(e.target.value)} 
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="">None / Fallow</option>
                            {CROPS_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">{t.soilType}</label>
                        <input 
                            type="text" 
                            value={soilType} 
                            onChange={e => setSoilType(e.target.value)} 
                            placeholder="e.g. Sandy Loam, Clay"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>
                    <div className="md:col-span-3">
                        <button 
                            type="submit" 
                            disabled={loading || !currentCrop || !soilType}
                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 flex justify-center items-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <RotateCw size={20} />}
                            {loading ? t.generating : t.generatePlan}
                        </button>
                    </div>
                </form>

                {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl mb-6">{error}</div>}

                {plan && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-800">
                            <p className="font-medium">{plan.intro}</p>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-800">{t.rotationPlan}</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {plan.plan.map((item: any, idx: number) => (
                                <div key={idx} className="bg-white border-2 border-gray-100 p-5 rounded-2xl hover:border-blue-300 transition shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-bl-xl">
                                        {item.season}
                                    </div>
                                    <div className="mt-4 mb-4">
                                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3">
                                            <Sprout />
                                        </div>
                                        <h4 className="text-lg font-bold text-gray-800">{item.crop}</h4>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            <span className="font-bold text-gray-500 block mb-1">{t.reason}</span>
                                            <p className="text-gray-700 bg-gray-50 p-2 rounded-lg">{item.reason}</p>
                                        </div>
                                        <div>
                                            <span className="font-bold text-gray-500 block mb-1">{t.benefit}</span>
                                            <p className="text-gray-700 bg-gray-50 p-2 rounded-lg">{item.benefits}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function AdminPanel({ t }: any) {
    const [users, setUsers] = useState<User[]>([]);
    const [allFarms, setAllFarms] = useState<Farm[]>([]);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const loadData = async () => {
        const u = await backend.getUsers();
        setUsers(u);
        const f = await backend.getFarms();
        setAllFarms(f);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user and their farms?')) {
            await backend.deleteUser(userId);
            loadData();
        }
    };

    const handleEdit = (user: User) => {
        setEditingUser({ ...user });
        setIsEditModalOpen(true);
    };

    const handleSaveUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;
        try {
            await backend.updateUser(editingUser);
            setIsEditModalOpen(false);
            setEditingUser(null);
            loadData();
        } catch (err: any) {
            alert(err.message);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800">User Management</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Location</th>
                            <th className="p-4">Farms</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="p-4 font-medium">{u.name}</td>
                                <td className="p-4 font-mono text-sm">
                                    <a href={`tel:${u.phoneNumber}`} className="text-blue-600 hover:underline font-bold flex items-center gap-1">
                                        <Phone size={14} /> {u.phoneNumber || 'N/A'}
                                    </a>
                                </td>
                                <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold ${u.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>{u.role}</span></td>
                                <td className="p-4 text-gray-500">{u.location}</td>
                                <td className="p-4 text-center font-bold text-gray-700">{allFarms.filter(f => f.ownerId === u.id).length}</td>
                                <td className="p-4 flex gap-2">
                                    <button 
                                        onClick={() => handleEdit(u)}
                                        className="text-blue-500 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition"
                                        title="Edit User"
                                    >
                                        <Pencil size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(u.id)}
                                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition"
                                        title="Delete User"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isEditModalOpen && editingUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Edit User</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
                        </div>
                        <form onSubmit={handleSaveUser} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input 
                                    type="text" 
                                    value={editingUser.name} 
                                    onChange={e => setEditingUser({...editingUser, name: e.target.value})} 
                                    className="w-full p-3 border rounded-lg" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input 
                                    type="text" 
                                    value={editingUser.phoneNumber || ''} 
                                    onChange={e => setEditingUser({...editingUser, phoneNumber: e.target.value})} 
                                    className="w-full p-3 border rounded-lg" 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input 
                                    type="text" 
                                    value={editingUser.location} 
                                    onChange={e => setEditingUser({...editingUser, location: e.target.value})} 
                                    className="w-full p-3 border rounded-lg" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                <select 
                                    value={editingUser.role} 
                                    onChange={e => setEditingUser({...editingUser, role: e.target.value as UserRole})} 
                                    className="w-full p-3 border rounded-lg"
                                >
                                    <option value={UserRole.FARMER}>Farmer</option>
                                    <option value={UserRole.ADMIN}>Admin</option>
                                </select>
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold">Cancel</button>
                                <button type="submit" className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

// -- Main App Component --

export default function App() {
    const [user, setUser] = useState<User | null>(null);
    const [language, setLanguage] = useState<Language>(Language.ENGLISH);
    const [view, setView] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    
    // View Data State
    const [farms, setFarms] = useState<Farm[]>([]);
    const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
    const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);

    const t = TRANSLATIONS[language];

    useEffect(() => {
        backend.getSession().then(u => {
            if (u) {
                setUser(u);
                loadUserData(u.id);
            }
            setLoading(false);
        });
    }, []);

    const loadUserData = async (currentUserId?: string) => {
        const targetId = currentUserId || user?.id;
        if (!targetId) return;
        const f = await backend.getFarms(targetId);
        setFarms(f);
    };

    const handleLogin = (u: User) => {
        setUser(u);
        loadUserData(u.id);
    };

    const handleLogout = async () => {
        await backend.logout();
        setUser(null);
    };

    const renderContent = () => {
        switch (view) {
            case 'dashboard': return <Dashboard user={user} farms={farms} t={t} setView={setView} setSelectedFarm={setSelectedFarm} />;
            case 'farms': return selectedFarm 
                ? <FarmDetails farm={selectedFarm} setFarm={setSelectedFarm} t={t} isRecordModalOpen={isRecordModalOpen} setIsRecordModalOpen={setIsRecordModalOpen} /> 
                : <MyFarms farms={farms} setFarms={setFarms} setSelectedFarm={setSelectedFarm} t={t} user={user} />;
            case 'doctor': return <AIDoctor user={user} language={language} t={t} />;
            case 'community': return <Community user={user} t={t} />;
            case 'study': return <StudyHub language={language} t={t} />;
            case 'market': return <MarketPrices t={t} />;
            case 'rotation': return <CropRotationPlanner language={language} t={t} />;
            case 'admin': return <AdminPanel t={t} />;
            default: return <Dashboard user={user} farms={farms} t={t} setView={setView} setSelectedFarm={setSelectedFarm} />;
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-green-600" /></div>;
    if (!user) return <AuthScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} t={t} />;

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full bg-green-700 text-white z-20 flex items-center justify-between p-4 shadow-md">
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}><Menu /></button>
                <h1 className="font-bold text-lg">ULIMI M'MANJA</h1>
                <button 
                    onClick={() => setLanguage(language === Language.ENGLISH ? Language.CHICHEWA : Language.ENGLISH)}
                    className="flex items-center gap-1 bg-green-800 hover:bg-green-600 px-3 py-1 rounded-full text-xs font-bold transition-colors border border-green-600"
                >
                    <Globe size={14} />
                    {language === Language.ENGLISH ? 'NY' : 'EN'}
                </button>
            </div>

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-green-800 text-white transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:flex-shrink-0 shadow-xl`}>
                <div className="p-6 flex flex-col h-full overflow-y-auto">
                    <h1 className="text-2xl font-bold mb-8 flex items-center gap-2"><Sprout /> ULIMI M'MANJA</h1>
                    <nav className="flex-1 space-y-2">
                        <NavButton icon={<Home />} label={t.dashboard} active={view === 'dashboard'} onClick={() => { setView('dashboard'); setSelectedFarm(null); setIsSidebarOpen(false); }} />
                        <NavButton icon={<Sprout />} label={t.myFarms} active={view === 'farms'} onClick={() => { setView('farms'); setSelectedFarm(null); setIsSidebarOpen(false); }} />
                        <NavButton icon={<Stethoscope />} label={t.aiDoctor} active={view === 'doctor'} onClick={() => { setView('doctor'); setIsSidebarOpen(false); }} />
                        <NavButton icon={<RotateCw />} label={t.cropRotation} active={view === 'rotation'} onClick={() => { setView('rotation'); setIsSidebarOpen(false); }} />
                        <NavButton icon={<BookOpen />} label={t.studyHub} active={view === 'study'} onClick={() => { setView('study'); setIsSidebarOpen(false); }} />
                        <NavButton icon={<TrendingUp />} label={t.marketPrices} active={view === 'market'} onClick={() => { setView('market'); setIsSidebarOpen(false); }} />
                        <NavButton icon={<Users />} label={t.community} active={view === 'community'} onClick={() => { setView('community'); setIsSidebarOpen(false); }} />
                        {user.role === UserRole.ADMIN && <NavButton icon={<Shield />} label={t.admin} active={view === 'admin'} onClick={() => { setView('admin'); setIsSidebarOpen(false); }} />}
                    </nav>
                    <div className="mt-8 pt-6 border-t border-green-700">
                        <button 
                            onClick={() => setLanguage(language === Language.ENGLISH ? Language.CHICHEWA : Language.ENGLISH)}
                            className="w-full flex items-center gap-3 px-2 py-2 mb-4 text-green-200 hover:text-white hover:bg-green-700 rounded-lg transition text-sm"
                        >
                            <Globe size={18} />
                            <span>{language === Language.ENGLISH ? 'Switch to Chichewa' : 'Sinthani ku English'}</span>
                        </button>
                        <div className="flex items-center gap-3 mb-4">
                            <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full bg-white" />
                            <div>
                                <p className="font-semibold text-sm">{user.name}</p>
                                <p className="text-xs text-green-300">{user.location}</p>
                            </div>
                        </div>
                        <button onClick={handleLogout} className="flex items-center gap-2 text-green-200 hover:text-white transition"><LogOut size={18} /> {t.logout}</button>
                    </div>
                </div>
            </div>

            {/* Overlay for mobile */}
            {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" onClick={() => setIsSidebarOpen(false)} />}

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-20 md:pt-8">
                {renderContent()}
            </main>
        </div>
    );
}

function NavButton({ icon, label, active, onClick }: any) {
    return (
        <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${active ? 'bg-white text-green-800 shadow-md font-bold' : 'hover:bg-green-700 text-green-100'}`}>
            {icon} {label}
        </button>
    );
}