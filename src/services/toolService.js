import { collection, getDocs, query, where, getDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { fallbackTools } from '../data/fallbackTools';

export const getAllTools = async () => {
  try {
    const toolsCol = collection(db, 'tools');
    const q = query(toolsCol, where("status", "==", "active"));
    const toolSnapshot = await getDocs(q);
    const toolList = toolSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // If no tools in db, return fallback
    if (toolList.length === 0) {
      console.warn("No tools found in Firestore, using fallback data.");
      return fallbackTools;
    }
    
    return toolList;
  } catch (error) {
    console.error("Error fetching tools:", error);
    return fallbackTools; // Return fallback on error (e.g., config not set yet)
  }
};

export const getToolBySlug = async (slug) => {
  try {
    const toolsCol = collection(db, 'tools');
    const q = query(toolsCol, where("slug", "==", slug), where("status", "==", "active"));
    const toolSnapshot = await getDocs(q);
    
    if (!toolSnapshot.empty) {
      const doc = toolSnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } else {
      // Fallback
      return fallbackTools.find(tool => tool.slug === slug) || null;
    }
  } catch (error) {
    console.error("Error fetching tool by slug:", error);
    return fallbackTools.find(tool => tool.slug === slug) || null;
  }
};
