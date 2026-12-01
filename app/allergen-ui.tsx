import {allergens,selectedAllergens,allergensReviewed,type MenuLang} from "../lib/allergens";
type A=(typeof allergens)[number];
function AllergenIcon({a}:{a:A}){return <svg className="allergenIcon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={a.path}/></svg>}
const labels={
 tr:{title:"Alerjenler",contains:"İçerir",unknown:"Alerjen bilgisi henüz doğrulanmadı. Lütfen personele danışın.",none:"Bildirilen 14 alerjen grubundan hiçbiri işaretlenmedi.",note:"Çapraz temas riski veya diğer alerjiler için personele danışın."},
 en:{title:"Allergens",contains:"Contains",unknown:"Allergen information has not been verified. Please ask our staff.",none:"None of the 14 listed allergen groups have been marked.",note:"Ask our staff about cross-contact or other allergies."},
 ru:{title:"Аллергены",contains:"Содержит",unknown:"Информация об аллергенах ещё не проверена. Обратитесь к персоналу.",none:"Ни одна из 14 групп аллергенов не отмечена.",note:"Уточните у персонала риск перекрёстного контакта и другие аллергены."}
};
export function MenuAllergens({tags,lang="tr"}:{tags?:readonly string[]|null;lang?:MenuLang}){
 const selected=selectedAllergens(tags),reviewed=allergensReviewed(tags),l=labels[lang];
 return <div className="menuAllergens" aria-label={l.title}>
 {selected.length>0&&<><div className="allergenHeading">{l.contains}</div><div className="allergenChips">{selected.map(a=><span className="allergenChip" key={a.id}><AllergenIcon a={a}/><span>{a[lang]}</span></span>)}</div></>}
 <div className="allergenNotice">{!reviewed?l.unknown:selected.length===0?l.none:null}{reviewed&&<span>{l.note}</span>}</div>
 </div>;
}
export function AllergenEditor({tags}:{tags?:readonly string[]|null}){
 const selected=selectedAllergens(tags);
 return <fieldset className="allergenEditor wide"><legend>Alerjen Bilgileri</legend>
 <p>Ürünün reçetesi, sosları, garnitürü ve tedarikçi bilgilerini kontrol ederek içerdiği alerjenleri seçin.</p>
 <div className="allergenOptions">{allergens.map(a=><label className="allergenOption" key={a.id}><input type="checkbox" name="allergen" value={a.id} defaultChecked={selected.some(x=>x.id===a.id)}/><AllergenIcon a={a}/><span>{a.tr}</span></label>)}</div>
 <label className="allergenReview"><input type="checkbox" name="allergens_reviewed" defaultChecked={allergensReviewed(tags)}/><span>Ürünün 14 alerjen grubuna ilişkin bilgilerini kontrol ettim.</span></label>
 <p>Boş seçim tek başına alerjen bulunmadığı anlamına gelmez. Sülfit bildirimi: toplam SO₂ 10 mg/kg veya 10 mg/L üzerinde. Değişiklikleri kaydedin.</p>
 </fieldset>;
}
